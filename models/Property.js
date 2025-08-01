// backend/models/Property.js
const mongoose = require('mongoose');

// Define the schema for Pricing Plans (since a property can have multiple plans)
const PricingPlanSchema = new mongoose.Schema({
  planName: { type: String, trim: true },
  areaSqft: { type: Number, min: 0 },
  price: { type: Number, min: 0 },
  maintenance: { type: Number, min: 0, default: 0 },
  bookingAmount: { type: Number, min: 0, default: 0 },
  isNegotiable: { type: Boolean, default: false }
}, { _id: false }); // We don't need an ObjectId for sub-documents

// Define the main Property Schema
const PropertySchema = new mongoose.Schema({
  // --- Property Media & Details (from image 4) ---
  title: {
    type: String,
    required: true,
    trim: true,
  },
  propertyType: { // House, Apartment, etc.
    type: String,
    enum: ['House', 'Apartment', 'Condo', 'Land', 'Villa'],
    required: true,
  },
  listingType: { // Sell, Rent, etc.
    type: String,
    enum: ['Sell', 'Rent'], // You can expand this if needed
    required: true,
  },
  furnishing: {
    type: String,
    enum: ['Fully Furnished', 'Semi Furnished', 'Unfurnished'],
  },
  bhkType: {
    type: String,
    enum: ['1BHK', '2BHK', '3BHK', '4BHK', '4+BHK'],
  },
  builtUpAreaSqft: {
    type: Number,
    min: 0,
  },
  carpetAreaSqft: {
    type: Number,
    min: 0,
  },
  propertyAge: {
    type: String,
    enum: ['0-1 years', '1-5 years', '5-10 years', '10+ years'],
  },
  possessionStatus: {
    type: String,
    enum: ['Ready to move', 'Under construction'],
  },
  coverImage: {
    type: String, // URL of the S3 image
  },
  galleryImages: [{
    type: String, // An array of S3 image URLs
  }],
  floorPlan: {
    type: String, // URL of the S3 file (image or PDF)
  },
  walkthroughVideo: {
    type: String, // URL of the S3 video file
  },

  // --- Pricing Plans (from image 2) ---
  pricingPlans: [PricingPlanSchema], // An array of pricing sub-documents

  // --- Location Information (from image 3) ---
  address: {
    type: String,
    required: true,
    trim: true,
  },
  city: {
    type: String,
    required: true,
    trim: true,
  },
  pincode: {
    type: String,
    trim: true,
  },
  nearbyLandmarks: {
    type: String,
    trim: true,
  },
  googleMapsLink: {
    type: String,
    trim: true,
  },

  // --- Amenities & Features (from image 6) ---
  parking: {
    type: String,
    enum: ['Covered', 'Open', 'Both', 'None'],
  },
  facing: {
    type: String,
    enum: ['East', 'West', 'North', 'South', 'North-East', 'South-East', 'North-West', 'South-West'],
  },
  waterSupply: {
    type: String,
    enum: ['Municipal', 'Borewell', 'Both', 'None'],
  },
  amenities: { // Using a sub-document or just a plain object to store booleans
    lift: { type: Boolean, default: false },
    powerBackup: { type: Boolean, default: false },
    gym: { type: Boolean, default: false },
    swimmingPool: { type: Boolean, default: false },
    garden: { type: Boolean, default: false },
    securityCCTV: { type: Boolean, default: false },
  },

  // --- Legal & Ownership Information (from image 5) ---
  ownershipType: {
    type: String,
    enum: ['Freehold', 'Leasehold', 'Co-operative Society', 'Power of Attorney'],
  },
  reraNumber: {
    type: String,
    trim: true,
  },
  reraRegistered: {
    type: Boolean,
    default: false,
  },
  titleDeed: {
    type: String, // URL of the S3 file
  },
  aadharPanCard: {
    type: String, // URL of the S3 file
  },

  // --- Seller Contact Information (from image 1) ---
  sellerName: {
    type: String,
    required: true,
    trim: true,
  },
  sellerEmail: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
  },
  mobileNumber: {
    type: String,
    required: true,
    trim: true,
  },
  preferredContactTime: {
    type: String,
    enum: ['Morning', 'Afternoon', 'Evening', 'Anytime'],
  },

  // --- Internal Fields ---
  owner: { // The User who submitted this property
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false,
  },
  isFeatured: { // For the featured listings section
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true // Automatically adds `createdAt` and `updatedAt`
});

module.exports = mongoose.model('Property', PropertySchema);