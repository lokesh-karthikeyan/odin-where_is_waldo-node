import { pgTable, serial, text } from "drizzle-orm/pg-core";

const characters = pgTable('characters', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  imagePath: text('image_path').notNull(),
})

export default characters;
