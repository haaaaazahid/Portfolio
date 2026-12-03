PORTFOLIO IMAGE FORMAT UPDATE

Replace these files (remove the trailing .txt when copying into the project):

1) client/src/pages/admin/Form.jsx.txt
   -> client/src/pages/admin/Form.jsx

2) server/src/utils/upload.js.txt
   -> server/src/utils/upload.js

Accepted image formats:
JPG, JPEG, PNG, WebP, GIF, AVIF, HEIC, HEIF, BMP, TIF and TIFF.
Maximum upload size: 10 MB per image.
SVG and non-image documents are intentionally not accepted.

Important:
- This is an image uploader, not a general file-storage system. Do not accept arbitrary
  executable, document, archive or unknown file types through this endpoint.
- HEIC/HEIF previews depend on browser support. Cloudinary delivery is requested in
  automatic browser-friendly format using f_auto.
- Cloudinary credentials must still be configured correctly in Render.
- This change does not by itself fix the earlier Cloudinary "Must supply api_key" error.
- Run `cd client; npm run build` locally before pushing.
- Commit and deploy both files together.
