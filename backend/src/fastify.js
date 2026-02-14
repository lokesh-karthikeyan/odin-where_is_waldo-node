import Fastify from 'fastify';
import fastifyEnv from '@fastify/env';
import fastifyCors from '@fastify/cors';
import fastifyStatic from '@fastify/static';
import fastifyPostgres from '@fastify/postgres';
import { fileURLToPath } from 'url';
import path from 'path';
import themesRouter from './services/themes/themes.router.js';
import dbConnector from './db/db.js';
import characterLocationsRouter from './services/character_locations/character_locations.router.js';
import scoresRouter from './services/scores/scores.router.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const fastify = Fastify({ logger: true });

const schema = {
  type: 'object',
  required: ['PORT'],
  properties: {
    PORT: { type: 'string', default: '3000' },
    DATABASE_URL: { type: 'string' },
  }
}

const envOptions = {
  confKey: 'config',
  schema,
  dotenv: true,
}

await fastify.register(fastifyEnv, envOptions);

await fastify.register(fastifyCors, {
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
});

await fastify.register(fastifyStatic, {
  root: path.join(__dirname, '../public/'),
  prefix: '/public/',
})

await fastify.register(fastifyPostgres, {
  connectionString: fastify.config.DATABASE_URL,
});

await fastify.register(dbConnector);

await fastify.register(themesRouter);
await fastify.register(characterLocationsRouter);
await fastify.register(scoresRouter);

export default fastify;
