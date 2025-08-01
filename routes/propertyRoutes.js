// backend/routes/propertyRoutes.js
const express = require('express');
const {
  getProperties, getPropertyById, createProperty
} = require('../controllers/propertyController');
// Note: 'protect' and 'authorizeRoles' are not imported for now
const upload = require('../utils/s3');

const router = express.Router();

const propertyUploads = upload.fields([
  { name: 'coverImage', maxCount: 1 },
  { name: 'galleryImages', maxCount: 10 },
  { name: 'floorPlan', maxCount: 1 },
  { name: 'titleDeed', maxCount: 1 },
  { name: 'aadharPanCard', maxCount: 1 },
  { name: 'walkthroughVideo', maxCount: 1 },
]);

router.route('/')
  .get(getProperties) // Public route to get all properties
  .post(propertyUploads, createProperty); // No authentication middleware for now

router.route('/:id')
  .get(getPropertyById); // Public route to get a single property

// Note: The .put, .delete, and /my-properties routes are removed for now
// as they rely on authentication.

module.exports = router;