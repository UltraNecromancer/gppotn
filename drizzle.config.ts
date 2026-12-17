// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { Config } from "drizzle-kit";

export default {
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dialect: "sqlite",
  dbCredentials: { url: "./marketpulse.db" },
} satisfies Config;
