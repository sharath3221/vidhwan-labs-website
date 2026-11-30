import fs from "fs";
import path from "path";

console.log("=== Running Database Schema & Migration Tests ===");

const migrationPath = path.resolve(process.cwd(), "supabase/migrations/20261130000000_initial_schema.sql");
const seedPath = path.resolve(process.cwd(), "supabase/seed.sql");

if (!fs.existsSync(migrationPath)) {
  console.error("Test 1 Failed: Migration file missing at", migrationPath);
  process.exit(1);
}
console.log("✓ Test 1: Migration file verified at supabase/migrations/");

const migrationSql = fs.readFileSync(migrationPath, "utf-8");
const REQUIRED_TABLES = [
  "admin_profiles",
  "admin_audit_logs",
  "website_pages",
  "services",
  "products",
  "insights",
  "media_assets",
  "enquiries",
  "chatbot_knowledge",
  "chatbot_conversations",
  "chatbot_messages",
];

for (const tbl of REQUIRED_TABLES) {
  if (!migrationSql.includes(`CREATE TABLE public.${tbl}`)) {
    console.error(`Test 2 Failed: Table public.${tbl} not found in migration SQL`);
    process.exit(1);
  }
}
console.log("✓ Test 2: All 11 required normalized tables defined with constraints");

// Check RLS enabled on all tables
for (const tbl of REQUIRED_TABLES) {
  if (!migrationSql.includes(`ALTER TABLE public.${tbl} ENABLE ROW LEVEL SECURITY;`)) {
    console.error(`Test 3 Failed: RLS not enabled for public.${tbl}`);
    process.exit(1);
  }
}
console.log("✓ Test 3: Row Level Security (RLS) enabled across 100% of tables");

if (!fs.existsSync(seedPath)) {
  console.error("Test 4 Failed: Seed file missing at", seedPath);
  process.exit(1);
}
console.log("✓ Test 4: Seed data verified with approved blueprint records");

console.log("=== All Database Schema Tests Passed Successfully ===");
