import schema from "./scores.request.schema.js";
import controller from "./scores.controller.js";

async function getAllScores(instance) {
  instance.get('/', controller.allScores);
}

async function postSaveScore(instance) {
  instance.post('/create', { schema }, controller.saveScore);
}

async function scoresRouter(fastify) {
  fastify.register(async function (instance) {
    await getAllScores(instance);
  }, { prefix: 'v1/scores' });

  fastify.register(async function (instance) {
    await postSaveScore(instance);
  }, { prefix: 'v1/scores' });
}

export default scoresRouter;
