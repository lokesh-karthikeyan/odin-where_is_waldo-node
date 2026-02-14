import { db, closeConnection } from "./client.js";
import themes from "../services/themes/themes.db.schema.js";
import characters from "../services/characters/characters.db.schema.js";
import characterLocations from "../services/character_locations/character_locations.db.schema.js";

async function seed() {
  try {
    console.log("🗑️  Cleaning database...");
    await db.delete(characterLocations);
    await db.delete(characters);
    await db.delete(themes);

    console.log("👤 Seeding characters registry...");
    const [waldo, odlaw, wenda, whitebeard] = await db.insert(characters).values([
      { name: 'Waldo', imagePath: '/images/characters/waldo.webp' },
      { name: 'Odlaw', imagePath: '/images/characters/odlaw.jpg' },
      { name: 'Wenda', imagePath: '/images/characters/wenda.webp' },
      { name: 'Whitebeard', imagePath: '/images/characters/whitebeard.webp' },
    ]).returning()

    console.log("🖼️  Seeding themes...");
    const [summer, winter] = await db.insert(themes).values([
      { name: 'Summer Beach', imagePath: '/images/themes/summer.jpg' },
      { name: 'Winter Wonderland', imagePath: '/images/themes/winter.jpg' }
    ]).returning();

    console.log("📍 Placing characters in themes...");
    await db.insert(characterLocations).values([
      { themeId: summer.id, characterId: waldo.id, x: 0.6232377416, y: 0.3655011780 },
      { themeId: summer.id, characterId: odlaw.id, x: 0.0897943745, y: 0.3408278003 },
      { themeId: summer.id, characterId: wenda.id, x: 0.7852073447, y: 0.3997697580 },
      { themeId: summer.id, characterId: whitebeard.id, x: 0.2596864040, y: 0.3394570572 },

      { themeId: winter.id, characterId: waldo.id, x: 0.8714737638, y: 0.7400379661 },
      { themeId: winter.id, characterId: odlaw.id, x: 0.3089815006, y: 0.6470101695 },
      { themeId: winter.id, characterId: wenda.id, x: 0.4911973042, y: 0.4081925424 },
      { themeId: winter.id, characterId: whitebeard.id, x: 0.0493019737, y: 0.7747498305 }
    ]);

    console.log("✅ Seed completed successfully!");
  } catch (error) {
    console.error("❌ Seed failed:", error);
  } finally {
    await closeConnection();
    process.exit(0);
  }
}

seed();
