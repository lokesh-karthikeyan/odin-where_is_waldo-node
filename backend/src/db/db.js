import { drizzle } from "drizzle-orm/node-postgres";
import fp from 'fastify-plugin';

async function dbConnector(fastify) {
  async function initializeDrizzle() {
    try {
      if (!fastify.pg) throw new Error('@fastify/postgres must be registered before src/db.js');
      const db = drizzle(fastify.pg.pool);
      fastify.decorate('db', db);
      fastify.log.info('✨ Drizzle ORM initialized and decorated');
    } catch (error) {
      fastify.log.error(`❌ Failed to initialize Drizzle: ${error.message}`);
      process.exit(1);
    }
  }

  fastify.addHook('onReady', initializeDrizzle);
}

export default fp(dbConnector);
