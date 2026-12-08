# Kiln

Kiln is a sample package catalog. **Start now** opens the cards. **Buy package** opens the details and can save an order in MySQL. Kiln does not mine and does not pay coins.

Pages:

- `/` home: dark header over a purple hero, then Mine the block, Team Mining, the mined-block counter, What is Easy Mining, Why Easy Mining, and questions. The black footer sits under that.
- `/privacy`, `/terms`, and `/contact` from that footer
- `/packages` the catalog after Start now: mined-block bar, SoloMining and TeamMining, USDT or BTC prices, tier cards, mass buy, and recent blocks
- `/signup` and `/login` account cards. After either one, the catalog opens. A new account starts with no credit. Google and Apple buttons stay on the card and explain that those providers are not connected. A password change requires the signed-in user and the current password.

Prices, supply, probability, and the sample counters are rows in MySQL.

## Local MySQL

Import `schema.sql`, then copy the environment file:

```bash
mysql -u root -p < schema.sql
cp .env.example .env.local
npm install
npm run dev
```

The dev server listens on http://127.0.0.1:4187.

## Hostinger

1. In hPanel, create a MySQL database and user. Note the host, database name, user, and password.
2. Open phpMyAdmin and import `schema.sql` into that database.
3. Create a Node.js app (Node 20 or newer) pointed at this project.
4. Set these environment variables on the app:

```
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=your_user
MYSQL_PASSWORD=your_password
MYSQL_DATABASE=your_database
AUTH_SECRET=a-long-random-string
```

5. Build and start:

```bash
npm install
npm run build
npm start
```

`npm start` listens on `PORT` when Hostinger sets it, otherwise 4187.

Add or edit packages in the `packages` table. The home page block counts are the `mined_blocks` table. Account credit is `users.balance_btc`.
