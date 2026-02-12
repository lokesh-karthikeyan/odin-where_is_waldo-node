import schema from "./themes.request.schema.js";
import controller from "./themes.controller.js";

async function getTheme(instance) {
  instance.get('/:name', { schema }, controller.getTheme);
}

async function themesRouter(fastify) {
  fastify.register(async function (instance) {
    await getTheme(instance);
  }, { prefix: '/v1/themes' });
}

export default themesRouter;
