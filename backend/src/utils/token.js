import crypto from "crypto";

const SECRET    = process.env.SECRET_KEY || 'WhereIsWaldo';
const KEY       = crypto.createHash("sha256").update(SECRET).digest();
const ALGO      = "aes-256-ctr";
const IV_LENGTH = 16;

function encryptPayload(payload) {
  const json   = JSON.stringify(payload);
  const iv     = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGO, KEY, iv);

  let encrypted = cipher.update(json, "utf8", "hex");
  encrypted += cipher.final("hex");

  return iv.toString("hex") + ":" + encrypted;
}

function decryptPayload(token) {
  const [ivHex, encrypted] = token.split(":");
  const iv = Buffer.from(ivHex, "hex");
  const decipher = crypto.createDecipheriv(ALGO, KEY, iv);

  let decrypted = decipher.update(encrypted, "hex", "utf8");
  decrypted += decipher.final("utf8");

  return JSON.parse(decrypted);
}

export {
  encryptPayload,
  decryptPayload,
}
