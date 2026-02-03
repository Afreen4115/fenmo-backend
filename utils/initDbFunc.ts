import { sql } from "./db.js";

export const initDb = async () => {
  try {
    await sql`CREATE EXTENSION IF NOT EXISTS "pgcrypto";`;

    await sql`DROP TABLE IF EXISTS expenses CASCADE;`;
    await sql`DROP TABLE IF EXISTS categories CASCADE;`;

    await sql`
      CREATE TABLE categories (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(100) UNIQUE NOT NULL,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );
    `;

    await sql`
      CREATE TABLE expenses (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        amount NUMERIC(12, 2) NOT NULL,
        category_id UUID REFERENCES categories(id) ON DELETE CASCADE,
        description TEXT,
        date DATE NOT NULL,
        request_id VARCHAR(255) UNIQUE,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );
    `;

    await sql`
      INSERT INTO categories (name) VALUES
      ('Food'),
      ('Transport'),
      ('Entertainment'),
      ('Other');
    `;    console.log("✅ Expense database table initialized successfully.");
  } catch (error) {
    console.error("❌ Error while creating tables:", error);
    process.exit(1);
  }
};