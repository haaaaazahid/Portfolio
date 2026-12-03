
const cloudinary = require("cloudinary").v2;

const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

console.log("[Cloudinary diagnostic]", {
  cloudNamePresent: Boolean(cloudName),
  apiKeyPresent: Boolean(apiKey),
  apiSecretPresent: Boolean(apiSecret),
  apiKeyLength: apiKey?.length || 0,
});

if (!cloudName || !apiKey || !apiSecret) {
  throw new Error("Cloudinary configuration is incomplete. Check Render environment variables.");
}

cloudinary.config({
  cloud_name: cloudName,
  api_key: apiKey,
  api_secret: apiSecret,
  secure: true,
});

module.exports = cloudinary;
