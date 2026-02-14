import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: [
    "./src/services/themes/themes.db.schema.js",
    "./src/services/characters/characters.db.schema.js",
    "./src/services/character_locations/character_locations.db.schema.js",
    "./src/services/scores/scores.db.schema.js",
  ],
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});
