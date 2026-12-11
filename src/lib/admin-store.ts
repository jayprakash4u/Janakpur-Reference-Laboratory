import type { RowDataPacket } from "mysql2";
import { initialAdminData, normalizeAdminData, type AdminData } from "@/app/admin/admin-data";
import { pool } from "@/lib/db";

type AdminRow = RowDataPacket & { data: string | AdminData };

async function ensureAdminStore() {
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS admin_content (
      id VARCHAR(64) PRIMARY KEY,
      data JSON NOT NULL,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  await pool.execute(
    "INSERT IGNORE INTO admin_content (id, data) VALUES (?, ?)",
    ["primary", JSON.stringify(initialAdminData)],
  );
}

export async function getAdminData(): Promise<AdminData> {
  await ensureAdminStore();
  const [rows] = await pool.execute<AdminRow[]>(
    "SELECT data FROM admin_content WHERE id = ? LIMIT 1",
    ["primary"],
  );
  const raw = rows[0]?.data;
  const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
  const data = normalizeAdminData(parsed);
  if (!data) throw new Error("Stored admin data is invalid.");
  return data;
}

export async function saveAdminData(data: AdminData): Promise<void> {
  await ensureAdminStore();
  await pool.execute(
    `INSERT INTO admin_content (id, data) VALUES (?, ?)
     ON DUPLICATE KEY UPDATE data = VALUES(data), updated_at = CURRENT_TIMESTAMP`,
    ["primary", JSON.stringify(data)],
  );
}
