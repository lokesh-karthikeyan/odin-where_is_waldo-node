import { encryptPayload, decryptPayload } from "./token.js";

async function updateDuration(token) {
  const payload = decryptPayload(token);
  const { startTime } = payload;

  const duration = Date.now() - startTime;
  return encryptPayload({ startTime, duration });
}

export default updateDuration;
