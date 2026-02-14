import fastify from "./src/fastify.js";

async function start() {
  try {
    await fastify.listen({ port: fastify.config.PORT });
    console.log(`Server running on http://localhost:${fastify.config.PORT}`);
  } catch (error) {
    fastify.log(error);
    process.exit(1);
  }
}

start();
