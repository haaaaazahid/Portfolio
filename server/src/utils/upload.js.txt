const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const cfg = require("../config/env");

// Accept common raster image formats. SVG is intentionally excluded.
const FORMATS = {
  ".jpg": { mime: ["image/jpeg", "image/jpg", "image/pjpeg"], cloud: "jpg" },
  ".jpeg": { mime: ["image/jpeg", "image/jpg", "image/pjpeg"], cloud: "jpeg" },
  ".png": { mime: ["image/png"], cloud: "png" },
  ".webp": { mime: ["image/webp"], cloud: "webp" },
  ".gif": { mime: ["image/gif"], cloud: "gif" },
  ".avif": { mime: ["image/avif"], cloud: "avif" },
  ".heic": { mime: ["image/heic", "image/heif", "application/octet-stream"], cloud: "heic" },
  ".heif": { mime: ["image/heif", "image/heic", "application/octet-stream"], cloud: "heif" },
  ".bmp": { mime: ["image/bmp", "image/x-ms-bmp", "application/octet-stream"], cloud: "bmp" },
  ".tif": { mime: ["image/tiff", "image/tif", "application/octet-stream"], cloud: "tiff" },
  ".tiff": { mime: ["image/tiff", "image/tif", "application/octet-stream"], cloud: "tiff" },
};

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const DIR = path.join(__dirname, "../../uploads");
fs.mkdirSync(DIR, { recursive: true });

function getFormat(file) {
  const ext = path.extname(file.originalname || "").toLowerCase();
  const format = FORMATS[ext];
  if (!format) return null;
  const mime = (file.mimetype || "").toLowerCase();
  // Some phones/browsers label HEIC, HEIF, BMP and TIFF as octet-stream.
  if (mime && mime !== "application/octet-stream" && !format.mime.includes(mime)) return null;
  return { ext, ...format };
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (getFormat(file)) return cb(null, true);
    cb(Object.assign(
      new Error("Unsupported image. Use JPG, JPEG, PNG, WebP, GIF, AVIF, HEIC/HEIF, BMP or TIFF. Maximum size: 10 MB."),
      { status: 400 }
    ));
  },
});

async function store(file, req) {
  const format = file && getFormat(file);
  if (!file?.buffer || !format) {
    throw Object.assign(new Error("Choose a supported image file (maximum 10 MB)."), { status: 400 });
  }

  if (cfg.cloudinary) {
    // Load the module that applies CLOUDINARY_* credentials to the SDK.
    const cloudinary = require("../config/cloudinary");
    return new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          folder: "zahid-portfolio",
          resource_type: "image",
          use_filename: false,
          unique_filename: true,
        },
        (error, result) => {
          if (error) return reject(error);
          if (!result?.secure_url) return reject(new Error("Cloudinary did not return an image URL."));
          // Ask Cloudinary to deliver browser-friendly output where possible.
          const deliveryUrl = result.secure_url.replace(
            "/upload/",
            "/upload/f_auto,q_auto/"
          );
          resolve(deliveryUrl);
        }
      ).end(file.buffer);
    });
  }

  // Local fallback is for development only; Render's local filesystem is ephemeral.
  const name = `${crypto.randomUUID()}${format.ext}`;
  await fs.promises.writeFile(path.join(DIR, name), file.buffer);
  return `${req.protocol}://${req.get("host")}/uploads/${name}`;
}

module.exports = { upload, store, DIR, MAX_FILE_SIZE };
