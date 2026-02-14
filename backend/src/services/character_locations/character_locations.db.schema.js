import { pgTable, serial, integer, real } from "drizzle-orm/pg-core";
import themes from "../themes/themes.db.schema.js";
import characters from "../characters/characters.db.schema.js";

const characterLocations = pgTable('character_locations', {
  id: serial('id').primaryKey(),
  themeId: integer('theme_id').notNull()
    .references(() => themes.id),
  characterId: integer('character_id').notNull()
    .references(() => characters.id),
  x: real('x').notNull(),
  y: real('y').notNull(),
});

export default characterLocations;
