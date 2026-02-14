import { eq } from "drizzle-orm";
import themes from "./themes.db.schema.js";
import characters from "../characters/characters.db.schema.js";
import { encryptPayload } from "../../utils/token.js";

const controller = {
  async getTheme(request, reply) {
    const themeMap = {
      summer: 'Summer Beach',
      winter: 'Winter Wonderland',
    }
    const { name } = request.params;
    const dbName   = themeMap[name];
    if (!dbName) return reply.code(400).send({ error: 'Invalid theme key' });

    const themeResult = await this.db.select().from(themes)
      .where(eq(themes.name, dbName))
      .limit(1);

    if (themeResult.length === 0) return reply.code(404).send({ error: 'Not found' });

    const allCharacters = await this.db.select().from(characters);

    const startTime = Date.now();
    const token = encryptPayload({ startTime, duration: 0 });

    return reply.send({ theme: themeResult[0], characters: allCharacters, token });
  }
}

export default controller;
