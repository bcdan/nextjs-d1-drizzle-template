import { defineConfig } from "drizzle-kit";
import path from "path";
import * as fs from "node:fs";

function getLocalD1DB() {
  try {
    const basePath = path.resolve(".wrangler");
    const dbFile = fs
      .readdirSync(basePath, { encoding: "utf-8", recursive: true })
      .find((f) => f.endsWith(".sqlite"));

    if (!dbFile) return undefined;
    return path.resolve(basePath, dbFile);
  } catch {
    return undefined;
  }
}

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./src/db/migrations",
  dialect: "sqlite",
  dbCredentials: {
    url: getLocalD1DB() || "file:./dev.db",
  },
});
