import { eq, and } from "drizzle-orm";
import characterLocations from "./character_locations.db.schema.js";
import updateDuration from "../../utils/duration.js";

const controller = {
  async postVerifyLocation(request, reply) {
    try {
      const { characterId, themeId, coords, token } = request.body;
      if (!characterId || !themeId || !coords || !token) {
        return reply.code(400).send({ error: "Missing required fields" });
      }

      const updatedToken = await updateDuration(token);

      const locationResult = await this.db.select().from(characterLocations)
        .where(and(
          eq(characterLocations.themeId, themeId),
          eq(characterLocations.characterId, characterId)
        ))
      .limit(1);

      if (locationResult.length === 0) {
        return reply.code(404).send({ error: "Location not found" });
      }

      const { x, y } = locationResult[0];
      const tolerance = 0.03;
      console.log(Math.abs(coords.x - x) <= tolerance && Math.abs(coords.y - y) <= tolerance)
      const isMatch = Math.abs(coords.x - x) <= tolerance && Math.abs(coords.y - y) <= tolerance;

      return reply.send({ success: isMatch, token: updatedToken });
    } catch (error) {
      request.log.error(error);
      return reply.code(500).send({ error: 'Internal server error' });
    }
  }
}

export default controller;
