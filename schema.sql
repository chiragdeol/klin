-- Kiln package catalog. Import once into an empty Hostinger database.

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(80) NOT NULL,
  email VARCHAR(190) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  balance_btc DECIMAL(16, 8) NOT NULL DEFAULT 0.00000000,
  country VARCHAR(80) NULL,
  newsletter TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS packages (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(40) NOT NULL,
  tier VARCHAR(40) NOT NULL,
  tier_title VARCHAR(80) NOT NULL,
  tier_blurb VARCHAR(160) NOT NULL,
  coin VARCHAR(12) NOT NULL,
  coin_name VARCHAR(40) NOT NULL,
  theme VARCHAR(20) NOT NULL,
  mode VARCHAR(16) NOT NULL,
  price_usdt DECIMAL(12, 2) NOT NULL,
  price_eur DECIMAL(12, 2) NOT NULL,
  price_btc DECIMAL(16, 8) NOT NULL,
  mining_speed VARCHAR(40) NOT NULL,
  global_speed VARCHAR(40) NOT NULL,
  duration_label VARCHAR(40) NOT NULL,
  probability VARCHAR(32) NOT NULL,
  reward_one VARCHAR(80) NOT NULL,
  reward_two VARCHAR(80) NOT NULL,
  supply INT UNSIGNED NOT NULL DEFAULT 40,
  active TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS orders (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id INT UNSIGNED NOT NULL,
  package_id INT UNSIGNED NOT NULL,
  price_btc DECIMAL(16, 8) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'running',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY orders_user (user_id),
  CONSTRAINT orders_user_fk FOREIGN KEY (user_id) REFERENCES users (id),
  CONSTRAINT orders_package_fk FOREIGN KEY (package_id) REFERENCES packages (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS mined_blocks (
  coin VARCHAR(12) NOT NULL,
  blocks_found INT UNSIGNED NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (coin)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS recent_blocks (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  package_name VARCHAR(40) NOT NULL,
  coin VARCHAR(12) NOT NULL,
  amount VARCHAR(40) NOT NULL,
  amount_eur DECIMAL(12, 2) NOT NULL,
  block_tag VARCHAR(24) NOT NULL,
  caught_ago VARCHAR(40) NOT NULL,
  extra_count INT UNSIGNED NOT NULL DEFAULT 0,
  theme VARCHAR(20) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS site_meta (
  k VARCHAR(40) NOT NULL,
  v VARCHAR(80) NOT NULL,
  PRIMARY KEY (k)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO mined_blocks (coin, blocks_found, sort_order) VALUES
  ('BTC', 206, 1),
  ('LTC', 5666, 2),
  ('ZEC', 13981, 3),
  ('DOGE', 14426, 4),
  ('BCH', 19690, 5),
  ('RVN', 174744, 6),
  ('KAS', 1402489, 7)
ON DUPLICATE KEY UPDATE blocks_found = VALUES(blocks_found), sort_order = VALUES(sort_order);

INSERT INTO site_meta (k, v) VALUES ('mined_eur', '0')
ON DUPLICATE KEY UPDATE v = VALUES(v);

INSERT INTO packages
  (name, tier, tier_title, tier_blurb, coin, coin_name, theme, mode, price_usdt, price_eur, price_btc, mining_speed, global_speed, duration_label, probability, reward_one, reward_two, supply, sort_order)
VALUES
  ('Silver 5', 'silver', 'Silver Packages', 'Sample card. No mining and no payout.', 'BCH', 'Bitcoin Cash', 'silver', 'solo', 5, 4.59, 0.00008306, '0.0040 EH/s', '3.85 EH/s', '≈ 1 hour', '1:159', 'No payout', 'No payout', 40, 10),
  ('Silver 20', 'silver', 'Silver Packages', 'Sample card. No mining and no payout.', 'BCH', 'Bitcoin Cash', 'silver', 'solo', 20, 18.37, 0.00033223, '0.0162 EH/s', '3.85 EH/s', '≈ 1 hour', '1:40', 'No payout', 'No payout', 30, 11),
  ('Silver 50', 'silver', 'Silver Packages', 'Sample card. No mining and no payout.', 'BCH', 'Bitcoin Cash', 'silver', 'solo', 50, 45.91, 0.00083056, '0.0409 EH/s', '3.85 EH/s', '≈ 1 hour', '1:16', 'No payout', 'No payout', 18, 12),
  ('Gold 5', 'gold', 'Gold Packages', 'Sample card. No mining and no payout.', 'BTC', 'Bitcoin', 'gold', 'solo', 5, 4.59, 0.00008306, '0.0040 EH/s', '943.35 EH/s', '≈ 1 hour', '1:38851', 'No payout', 'No payout', 40, 20),
  ('Gold 20', 'gold', 'Gold Packages', 'Sample card. No mining and no payout.', 'BTC', 'Bitcoin', 'gold', 'solo', 20, 18.37, 0.00033223, '0.0162 EH/s', '943.35 EH/s', '≈ 1 hour', '1:9719', 'No payout', 'No payout', 24, 21),
  ('Gold 50', 'gold', 'Gold Packages', 'Sample card. No mining and no payout.', 'BTC', 'Bitcoin', 'gold', 'solo', 50, 45.91, 0.00083056, '0.0409 EH/s', '943.35 EH/s', '≈ 1 hour', '1:3849', 'No payout', 'No payout', 12, 22),
  ('Titanium S', 'titanium', 'Titanium Packages', 'Sample card. No mining and no payout.', 'KAS', 'Kaspa', 'titanium', 'solo', 8, 7.34, 0.00013289, '0.80 PH/s', '36.40 PH/s', '≈ 1 hour', '1:420', 'No payout', 'No payout', 36, 30),
  ('Titanium M', 'titanium', 'Titanium Packages', 'Sample card. No mining and no payout.', 'KAS', 'Kaspa', 'titanium', 'solo', 25, 22.95, 0.00041528, '2.50 PH/s', '36.40 PH/s', '≈ 1 hour', '1:134', 'No payout', 'No payout', 20, 31),
  ('Titanium L', 'titanium', 'Titanium Packages', 'Sample card. No mining and no payout.', 'KAS', 'Kaspa', 'titanium', 'solo', 60, 55.08, 0.00099668, '6.10 PH/s', '36.40 PH/s', '≈ 1 hour', '1:55', 'No payout', 'No payout', 10, 32),
  ('Bronze S', 'bronze', 'Bronze Packages', 'Sample card. No mining and no payout.', 'ZEC', 'Zcash', 'bronze', 'solo', 5, 4.59, 0.00008306, '0.12 kSol/s', '9.80 kSol/s', '≈ 1 hour', '1:2100', 'No payout', 'No payout', 40, 40),
  ('Bronze M', 'bronze', 'Bronze Packages', 'Sample card. No mining and no payout.', 'ZEC', 'Zcash', 'bronze', 'solo', 20, 18.37, 0.00033223, '0.48 kSol/s', '9.80 kSol/s', '≈ 1 hour', '1:525', 'No payout', 'No payout', 22, 41),
  ('Bronze L', 'bronze', 'Bronze Packages', 'Sample card. No mining and no payout.', 'ZEC', 'Zcash', 'bronze', 'solo', 50, 45.91, 0.00083056, '1.20 kSol/s', '9.80 kSol/s', '≈ 1 hour', '1:210', 'No payout', 'No payout', 12, 42),
  ('Iron 5', 'iron', 'Iron Packages', 'Sample card. No mining and no payout.', 'RVN', 'Ravencoin', 'iron', 'solo', 5, 4.59, 0.00008306, '0.08 TH/s', '2.10 TH/s', '≈ 1 hour', '1:860', 'No payout', 'No payout', 30, 50),
  ('Iron 20', 'iron', 'Iron Packages', 'Sample card. No mining and no payout.', 'RVN', 'Ravencoin', 'iron', 'solo', 20, 18.37, 0.00033223, '0.32 TH/s', '2.10 TH/s', '≈ 1 hour', '1:215', 'No payout', 'No payout', 16, 51),
  ('Iron 50', 'iron', 'Iron Packages', 'Sample card. No mining and no payout.', 'RVN', 'Ravencoin', 'iron', 'solo', 50, 45.91, 0.00083056, '0.80 TH/s', '2.10 TH/s', '≈ 1 hour', '1:86', 'No payout', 'No payout', 8, 52),
  ('Team Bronze', 'bronze', 'Team Bronze', 'Sample card. No mining and no payout.', 'ZEC', 'Zcash', 'bronze', 'team', 5, 4.59, 0.00008306, '0.004 GSol/s', '40.23 GSol/s', '≈ 1 hour(s)', '1:71', 'No payout', 'No payout', 100, 60),
  ('Team Palladium', 'palladium', 'Team Palladium', 'Sample card. No mining and no payout.', 'LTC', 'Litecoin', 'palladium', 'team', 15, 13.77, 0.00024917, '0.6674 TH/s', '2.54 PH/s', '≈ 1 hour(s)', '1:159', 'No payout', 'No payout', 77, 61),
  ('Team Silver USDT', 'silver', 'Team Silver USDT', 'Sample card. No mining and no payout.', 'BCH', 'Bitcoin Cash', 'silver', 'team', 8, 7.34, 0.00013289, '0.0017 EH/s', '4.01 EH/s', '≈ 1 hour(s)', '1:396', 'No payout', 'No payout', 80, 62),
  ('Team Gold USDT', 'gold', 'Team Gold USDT', 'Sample card. No mining and no payout.', 'BTC', 'Bitcoin', 'gold', 'team', 20, 18.37, 0.00033223, '0.0042 EH/s', '974.81 EH/s', '≈ 2 hour(s)', '1:19246', 'No payout', 'No payout', 400, 63);

INSERT INTO recent_blocks
  (package_name, coin, amount, amount_eur, block_tag, caught_ago, extra_count, theme, sort_order)
VALUES
  ('Titanium S', 'KAS', 'sample', 0, '#604806864', '3 minutes ago', 2, 'titanium', 1),
  ('Team Palladium', 'DOGE', 'sample', 0, '#6480197', '8 minutes ago', 0, 'palladium', 2),
  ('Titanium S', 'KAS', 'sample', 0, '#604803768', '9 minutes ago', 89, 'titanium', 3),
  ('Silver L', 'BCH', 'sample', 0, '#979756', '2 hours ago', 2, 'silver', 4),
  ('Titanium S', 'KAS', 'sample', 0, '#604648848', '4 hours ago', 32, 'titanium', 5),
  ('Silver L', 'BCH', 'sample', 0, '#979738', '5 hours ago', 158, 'silver', 6),
  ('Titanium S', 'KAS', 'sample', 0, '#604630880', '5 hours ago', 0, 'titanium', 7),
  ('Silver L', 'BCH', 'sample', 0, '#979719', '7 hours ago', 0, 'silver', 8),
  ('Team Palladium', 'DOGE', 'sample', 0, '#6479773', '8 hours ago', 0, 'palladium', 9),
  ('Bronze S', 'ZEC', 'sample', 0, '#3629180', '8 hours ago', 0, 'bronze', 10);
