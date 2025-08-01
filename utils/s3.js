// backend/utils/s3.js
const AWS = require('aws-sdk');
const multer = require('multer');
const multerS3 = require('multer-s3');
require('dotenv').config();

// Configure AWS SDK with credentials and region
const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION,
});

// We'll use a single multer instance for all uploads but with multiple fields.
// Multer-S3 handles streaming each file to S3.
const upload = multer({
  storage: multerS3({
    s3: s3,
    bucket: process.env.S3_BUCKET_NAME,
    acl: 'public-read',
    contentType: multerS3.AUTO_CONTENT_TYPE,
    key: function (req, file, cb) {
      // The key (filename) is generated based on the field name and original name
      // This ensures files for different purposes are stored in separate "folders" in S3
      cb(null, `${file.fieldname}/${Date.now().toString()}-${file.originalname}`);
    },
  }),
  limits: {
    fileSize: 1024 * 1024 * 10 // Max file size: 10 MB (as indicated in your form)
  },
  fileFilter: (req, file, cb) => {
    // A single file filter for all uploads
    if (file.mimetype.startsWith('image/') || file.mimetype.startsWith('application/pdf')) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type! Only images and PDFs are allowed.'), false);
    }
  }
});

module.exports = upload;