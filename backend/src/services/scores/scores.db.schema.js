import { pgTable, serial, varchar, integer } from "drizzle-orm/pg-core";
import themes from "../themes/themes.db.schema.js";

const scores = pgTable('scores', {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  themeId: integer("theme_id").notNull()
    .references(() => themes.id),
  duration: integer("duration").notNull(),
})

export default scores;
