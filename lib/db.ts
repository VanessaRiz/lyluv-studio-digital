import { neon } from "@neondatabase/serverless";

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string | null;
  created_at: Date | string;
}

interface SeedProduct {
  name: string;
  price: number;
  description: string;
}

const SEED_PRODUCTS: readonly SeedProduct[] = [
  {
    name: "Bundle Template Instagram Skincare (30 Slide)",
    price: 45000,
    description:
      "Template feed & story Canva siap pakai untuk brand kecantikan lokal.",
  },
  {
    name: "Kit Kalender Konten Kreator & UMKM",
    price: 25000,
    description:
      "Perencana jadwal upload bulanan terintegrasi untuk TikTok, Reels, dan Shorts.",
  },
  {
    name: "Paket Media Kit & Rate Card Kreator",
    price: 35000,
    description:
      "Template portofolio profesional untuk kerja sama endorsement brand.",
  },
  {
    name: "Template E-Katalog Produk WhatsApp Business",
    price: 30000,
    description:
      "Katalog digital interaktif format PDF & tautan untuk jualan online.",
  },
];

// Advisory lock key to prevent concurrent cold starts from seeding duplicates.
const SEED_LOCK_KEY = 94827103;

let initPromise: Promise<void> | null = null;

function isPgErrorCode(error: unknown, codes: readonly string[]): boolean {
  if (typeof error !== "object" || error === null || !("code" in error)) {
    return false;
  }
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" && codes.includes(code);
}

/**
 * Returns a Neon serverless query function using `process.env.DATABASE_URL`.
 */
export function getSql() {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    throw new Error("Environment variable DATABASE_URL belum dikonfigurasi.");
  }
  return neon(databaseUrl);
}

async function initializeProductsSchema(): Promise<void> {
  const sql = getSql();

  const [existing] = await sql`
    SELECT to_regclass('public.products') AS table_ref
  `;

  if (!existing?.table_ref) {
    try {
      await sql`
        CREATE TABLE IF NOT EXISTS products (
          id SERIAL PRIMARY KEY,
          name VARCHAR(100) NOT NULL,
          price INTEGER NOT NULL,
          description TEXT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `;
    } catch (error) {
      // Handle rare concurrent CREATE TABLE IF NOT EXISTS race on pg_type/duplicate_table.
      if (!isPgErrorCode(error, ["42P07", "23505"])) {
        throw error;
      }
      const [recheck] = await sql`
        SELECT to_regclass('public.products') AS table_ref
      `;
      if (!recheck?.table_ref) {
        throw error;
      }
    }
  }

  const [countRow] = await sql`
    SELECT COUNT(*)::int AS total FROM products
  `;

  if (Number(countRow?.total ?? 0) === 0) {
    const [p1, p2, p3, p4] = SEED_PRODUCTS;
    await sql.transaction((txn) => [
      txn`SELECT pg_advisory_xact_lock(${SEED_LOCK_KEY})`,
      txn`
        INSERT INTO products (name, price, description)
        SELECT v.name, v.price, v.description
        FROM (
          VALUES
            (CAST(${p1.name} AS VARCHAR(100)), CAST(${p1.price} AS INTEGER), CAST(${p1.description} AS TEXT)),
            (CAST(${p2.name} AS VARCHAR(100)), CAST(${p2.price} AS INTEGER), CAST(${p2.description} AS TEXT)),
            (CAST(${p3.name} AS VARCHAR(100)), CAST(${p3.price} AS INTEGER), CAST(${p3.description} AS TEXT)),
            (CAST(${p4.name} AS VARCHAR(100)), CAST(${p4.price} AS INTEGER), CAST(${p4.description} AS TEXT))
        ) AS v(name, price, description)
        WHERE NOT EXISTS (SELECT 1 FROM products)
      `,
    ]);
  }
}

/**
 * Ensures the `products` table exists and contains the initial 4 seed products when empty.
 */
export async function ensureProductsTable(): Promise<void> {
  if (!initPromise) {
    initPromise = initializeProductsSchema().catch((error) => {
      initPromise = null;
      throw error;
    });
  }
  await initPromise;
}

/**
 * Fetches all products ordered from newest to oldest.
 */
export async function getProducts(): Promise<Product[]> {
  await ensureProductsTable();
  const sql = getSql();

  const queryProducts = async () => {
    const rows = await sql`
      SELECT id, name, price, description, created_at
      FROM products
      ORDER BY created_at DESC, id DESC
    `;

    return rows.map((row) => ({
      id: Number(row.id),
      name: String(row.name),
      price: Number(row.price),
      description: row.description === null ? null : String(row.description),
      created_at:
        row.created_at instanceof Date
          ? row.created_at.toISOString()
          : String(row.created_at),
    }));
  };

  try {
    return await queryProducts();
  } catch (error) {
    // Re-initialize automatically if the table was dropped while the instance stayed warm.
    if (isPgErrorCode(error, ["42P01"])) {
      initPromise = null;
      await ensureProductsTable();
      return await queryProducts();
    }
    throw error;
  }
}

/**
 * Inserts a new product into the `products` table.
 */
export async function insertProduct(input: {
  name: string;
  price: number;
  description: string | null;
}): Promise<Product> {
  await ensureProductsTable();
  const sql = getSql();

  const [created] = await sql`
    INSERT INTO products (name, price, description)
    VALUES (${input.name}, ${input.price}, ${input.description})
    RETURNING id, name, price, description, created_at
  `;

  return {
    id: Number(created.id),
    name: String(created.name),
    price: Number(created.price),
    description:
      created.description === null ? null : String(created.description),
    created_at:
      created.created_at instanceof Date
        ? created.created_at.toISOString()
        : String(created.created_at),
  };
}
