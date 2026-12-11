import mysql from "mysql2/promise";

type SqlValue = string | number | bigint | boolean | Date | null | Buffer;

export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl:
    process.env.DB_DEV_SELF_SIGNED === "1"
      ? { rejectUnauthorized: false }
      : undefined,
  waitForConnections: true,
  connectionLimit: 10,
});

export async function query<T = unknown>(sql: string, params?: SqlValue[]) {
  const [rows] = await pool.execute(sql, params);
  return rows as T;
}
