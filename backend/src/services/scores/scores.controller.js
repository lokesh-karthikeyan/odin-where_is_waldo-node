import scores from "./scores.db.schema.js";
import themes from "../themes/themes.db.schema.js";
import { decryptPayload } from "../../utils/token.js";
import { eq } from "drizzle-orm";

const controller = {
  async allScores(request, reply) {
    try {
      const result = await this.db.select({
        id: scores.id,
        name: scores.name,
        duration: scores.duration,
        themeName: themes.name,
      }).from(scores)
      .leftJoin(themes, eq(scores.themeId, themes.id))
      .orderBy(scores.duration);

      return reply.send({ success: true, scores: result });
    } catch (error) {
      request.log.error(error);
      reply.status(500).send({ success: false, error: "Failed to fetch scores" });
    }
  },

  async saveScore(request, reply) {
    const { themeId, name, token } = request.body;
    if (!themeId || !name || !token) {
      return reply.code(400).send({ success: false, error: "Missing required fields" });
    }

    try {
      const payload = decryptPayload(token);
      const { duration } = payload;

      if (!duration) {
        return reply.code(400).send({ success: false, error: "Invalid token: no duration" });
      }

      const [newScore] = await this.db.insert(scores)
        .values({
          name,
          themeId,
          duration: Math.floor(duration / 1000),
        })
        .returning();

      return reply.send({ success: true, score: newScore });
    } catch (error) {
      request.log.error(error);
      return reply.code(500).send({ success: false, error: "Failed to save score" });
    }
  }
};

export default controller;
