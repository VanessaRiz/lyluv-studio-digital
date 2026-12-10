import { NextResponse } from "next/server";
import { getSql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const sql = getSql();
    const [row] = await sql`
      SELECT NOW() AS server_time, current_database() AS db_name
    `;

    const timestamp =
      row?.server_time instanceof Date
        ? row.server_time.toISOString()
        : String(row?.server_time ?? new Date().toISOString());

    return NextResponse.json(
      {
        status: "ok",
        database: "connected",
        db_name: row?.db_name ? String(row.db_name) : null,
        timestamp,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Health check failed:", error);
    return NextResponse.json(
      {
        status: "error",
        database: "disconnected",
        error:
          error instanceof Error
            ? error.message
            : "Database connection failed",
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}
