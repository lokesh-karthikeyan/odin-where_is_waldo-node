import { pgTable, serial, integer } from "drizzle-orm/pg-core";
import themes from "../themes/themes.db.schema";
import characters from "../characters/characters.db.schema";

const characterLocations = pgTable('character_locations', {
  id: serial('id').primaryKey(),
  themeId: integer('theme_id').notNull()
    .references(() => themes.id),
  characterId: integer('character_id').notNull()
    .references(() => characters.id),
  x: integer('x').notNull(),
  y: integer('y').notNull(),
});

export default characterLocations;
