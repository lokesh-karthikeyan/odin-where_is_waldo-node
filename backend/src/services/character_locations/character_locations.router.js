import schema from './character_locations.request.schema.js';
import controller from './character_locations.controller.js';

async function postVerifyLocation(instance) {
  instance.post("/verify-location", { schema }, controller.postVerifyLocation);
}

async function characterLocationsRouter(fastify) {
  fastify.register(async function (instance) {
    await postVerifyLocation(instance);
  }, { prefix: '/v1/character_locations' });
}

export default characterLocationsRouter;
