import mysql, { type RowDataPacket } from "mysql2/promise";
import { SAMPLE_MINED_EUR, SAMPLE_PACKAGES, SAMPLE_RECENT, SAMPLE_STATS } from "@/lib/catalog";

export type UserRow = {
  id: number;
  name: string;
  email: string;
  balanceBtc: number;
};

export type PackageRow = {
  id: number;
  name: string;
  tier: string;
  tierTitle: string;
  tierBlurb: string;
  coin: string;
  coinName: string;
  theme: string;
  mode: string;
  priceUsdt: number;
  priceEur: number;
  priceBtc: number;
  miningSpeed: string;
  globalSpeed: string;
  durationLabel: string;
  probability: string;
  rewardOne: string;
  rewardTwo: string;
  supply: number;
};

export type OrderRow = {
  id: number;
  packageId: number;
  packageName: string;
  coin: string;
  coinName: string;
  mode: string;
  priceBtc: number;
  status: string;
  createdAt: string;
};

export type BlockStat = {
  coin: string;
  blocksFound: number;
};

export type RecentBlock = {
  id: number;
  packageName: string;
  coin: string;
  amount: string;
  amountEur: number;
  blockTag: string;
  caughtAgo: string;
  extraCount: number;
  theme: string;
};

const globalForDb = globalThis as unknown as { kilnPool?: mysql.Pool };

export function databaseConfigured() {
  return Boolean(process.env.MYSQL_HOST && process.env.MYSQL_USER && process.env.MYSQL_PASSWORD && process.env.MYSQL_DATABASE);
}

export function getPool() {
  if (!databaseConfigured()) {
    throw new Error("MySQL is not configured.");
  }
  if (!globalForDb.kilnPool) {
    globalForDb.kilnPool = mysql.createPool({
      host: process.env.MYSQL_HOST,
      port: Number(process.env.MYSQL_PORT || 3306),
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      database: process.env.MYSQL_DATABASE,
      waitForConnections: true,
      connectionLimit: 8,
      decimalNumbers: true,
      connectTimeout: 4000,
    });
  }
  return globalForDb.kilnPool;
}

async function fromDatabase<T>(read: () => Promise<T>, sample: T): Promise<T> {
  if (!databaseConfigured()) return sample;
  try {
    return await read();
  } catch {
    return sample;
  }
}

function num(value: unknown) {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : 0;
}

function mapPackage(row: RowDataPacket): PackageRow {
  return {
    id: Number(row.id),
    name: String(row.name),
    tier: String(row.tier),
    tierTitle: String(row.tier_title),
    tierBlurb: String(row.tier_blurb),
    coin: String(row.coin),
    coinName: String(row.coin_name),
    theme: String(row.theme),
    mode: String(row.mode),
    priceUsdt: num(row.price_usdt),
    priceEur: num(row.price_eur),
    priceBtc: num(row.price_btc),
    miningSpeed: String(row.mining_speed),
    globalSpeed: String(row.global_speed),
    durationLabel: String(row.duration_label),
    probability: String(row.probability),
    rewardOne: String(row.reward_one),
    rewardTwo: String(row.reward_two),
    supply: Number(row.supply),
  };
}

export async function listPackages() {
  return fromDatabase(async () => {
    const [rows] = await getPool().query<RowDataPacket[]>(
      "SELECT * FROM packages WHERE active = 1 ORDER BY sort_order, id",
    );
    return rows.map(mapPackage);
  }, SAMPLE_PACKAGES);
}

export async function listStats(): Promise<BlockStat[]> {
  return fromDatabase(async () => {
    const [rows] = await getPool().query<RowDataPacket[]>(
      "SELECT coin, blocks_found FROM mined_blocks ORDER BY sort_order, coin",
    );
    return rows.map((row) => ({ coin: String(row.coin), blocksFound: Number(row.blocks_found) }));
  }, SAMPLE_STATS);
}

export async function minedEuroTotal() {
  return fromDatabase(async () => {
    const [rows] = await getPool().query<RowDataPacket[]>("SELECT v FROM site_meta WHERE k = 'mined_eur' LIMIT 1");
    return rows[0] ? num(rows[0].v) : 0;
  }, SAMPLE_MINED_EUR);
}

export async function listRecent(): Promise<RecentBlock[]> {
  return fromDatabase(async () => {
    const [rows] = await getPool().query<RowDataPacket[]>(
      "SELECT * FROM recent_blocks ORDER BY sort_order, id",
    );
    return rows.map((row) => ({
      id: Number(row.id),
      packageName: String(row.package_name),
      coin: String(row.coin),
      amount: String(row.amount),
      amountEur: num(row.amount_eur),
      blockTag: String(row.block_tag),
      caughtAgo: String(row.caught_ago),
      extraCount: Number(row.extra_count),
      theme: String(row.theme),
    }));
  }, SAMPLE_RECENT);
}

export async function findUserByEmail(email: string) {
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT id, name, email, password_hash, balance_btc FROM users WHERE email = ? LIMIT 1",
    [email],
  );
  return rows[0] ?? null;
}

export async function findUserById(id: number): Promise<UserRow | null> {
  if (!databaseConfigured()) return null;
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT id, name, email, balance_btc FROM users WHERE id = ? LIMIT 1",
    [id],
  );
  const row = rows[0];
  if (!row) return null;
  return { id: Number(row.id), name: String(row.name), email: String(row.email), balanceBtc: num(row.balance_btc) };
}

export async function createUser(input: { name: string; email: string; passwordHash: string; country: string; newsletter: boolean }) {
  const [result] = await getPool().query<mysql.ResultSetHeader>(
    "INSERT INTO users (name, email, password_hash, country, newsletter) VALUES (?, ?, ?, ?, ?)",
    [input.name, input.email, input.passwordHash, input.country, input.newsletter ? 1 : 0],
  );
  return findUserById(result.insertId);
}

export async function updatePassword(email: string, passwordHash: string) {
  const [result] = await getPool().query<mysql.ResultSetHeader>(
    "UPDATE users SET password_hash = ? WHERE email = ?",
    [passwordHash, email],
  );
  return result.affectedRows > 0;
}

export async function listOrders(userId: number): Promise<OrderRow[]> {
  const [rows] = await getPool().query<RowDataPacket[]>(
    `SELECT o.id, o.package_id, o.price_btc, o.status, o.created_at,
            p.name, p.coin, p.coin_name, p.mode
     FROM orders o
     JOIN packages p ON p.id = o.package_id
     WHERE o.user_id = ?
     ORDER BY o.id DESC`,
    [userId],
  );
  return rows.map((row) => ({
    id: Number(row.id),
    packageId: Number(row.package_id),
    packageName: String(row.name),
    coin: String(row.coin),
    coinName: String(row.coin_name),
    mode: String(row.mode),
    priceBtc: num(row.price_btc),
    status: String(row.status),
    createdAt: new Date(row.created_at).toISOString(),
  }));
}

export async function buyPackage(userId: number, packageId: number) {
  const conn = await getPool().getConnection();
  try {
    await conn.beginTransaction();
    const [packs] = await conn.query<RowDataPacket[]>(
      "SELECT id, price_btc, supply, active FROM packages WHERE id = ? FOR UPDATE",
      [packageId],
    );
    const pack = packs[0];
    if (!pack || Number(pack.active) !== 1) {
      throw new Error("That package is not available.");
    }
    if (Number(pack.supply) < 1) {
      throw new Error("There is no supply left for this package.");
    }
    const price = num(pack.price_btc);
    const [users] = await conn.query<RowDataPacket[]>(
      "SELECT balance_btc FROM users WHERE id = ? FOR UPDATE",
      [userId],
    );
    const user = users[0];
    if (!user) throw new Error("Account not found.");
    if (num(user.balance_btc) < price) {
      throw new Error("The account balance is below this package price.");
    }
    await conn.query("UPDATE users SET balance_btc = balance_btc - ? WHERE id = ?", [price, userId]);
    await conn.query("UPDATE packages SET supply = supply - 1 WHERE id = ?", [packageId]);
    await conn.query("INSERT INTO orders (user_id, package_id, price_btc, status) VALUES (?, ?, ?, 'running')", [
      userId,
      packageId,
      price,
    ]);
    await conn.commit();
  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
}
