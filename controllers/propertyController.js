// backend/controllers/propertyController.js
const Property = require('../models/Property');

// @desc    Get all properties (with filtering)
// @route   GET /api/properties
// @access  Public
const getProperties = async (req, res) => {
  try {
    const { location, propertyType, priceRange, search } = req.query;
    const query = {};

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }
    if (propertyType && propertyType !== 'Any Type') {
      query.propertyType = propertyType;
    }
    if (priceRange && priceRange !== 'Any Price') {
      let [minPrice, maxPrice] = priceRange.split('-').map(p => {
          if (p.includes('L')) return parseFloat(p.replace('₹', '').replace('L', '')) * 100000;
          if (p.includes('Cr')) return parseFloat(p.replace('₹', '').replace('Cr', '')) * 10000000;
          if (p.includes('+')) return parseFloat(p.replace('₹', '').replace('+', '')) * 10000000;
          return parseFloat(p.replace('₹', ''));
      });
      if (maxPrice) {
        query.pricingPlans = { $elemMatch: { price: { $gte: minPrice, $lte: maxPrice } } };
      } else {
        query.pricingPlans = { $elemMatch: { price: { $gte: minPrice } } };
      }
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { nearbyLandmarks: { $regex: search, $options: 'i' } },
      ];
    }

    const properties = await Property.find(query).sort({ createdAt: -1 });
    res.json(properties);
  } catch (error) {
    console.error('Error fetching properties:', error);
    res.status(500).json({ message: 'Server Error: Could not fetch properties' });
  }
};

// @desc    Get single property by ID
// @route   GET /api/properties/:id
// @access  Public
const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (property) {
      res.json(property);
    } else {
      res.status(404).json({ message: 'Property not found' });
    }
  } catch (error) {
    console.error('Error fetching property by ID:', error);
    res.status(500).json({ message: 'Server Error: Could not fetch property' });
  }
};

// @desc    Create a new property
// @route   POST /api/properties
// @access  Public (TEMPORARILY)
const createProperty = async (req, res) => {
  const {
    title, propertyType, listingType, furnishing, bhkType, builtUpAreaSqft, carpetAreaSqft,
    propertyAge, possessionStatus, address, city, pincode, nearbyLandmarks, googleMapsLink,
    parking, facing, waterSupply, ownershipType, reraNumber, reraRegistered,
    sellerName, sellerEmail, mobileNumber, preferredContactTime, pricingPlans, amenities
  } = req.body;

  const files = req.files;
  const coverImage = files?.coverImage?.[0]?.location;
  const galleryImages = files?.galleryImages?.map(file => file.location) || [];
  const floorPlan = files?.floorPlan?.[0]?.location;
  const titleDeed = files?.titleDeed?.[0]?.location;
  const aadharPanCard = files?.aadharPanCard?.[0]?.location;
  const walkthroughVideo = files?.walkthroughVideo?.[0]?.location;

  const parsedPricingPlans = JSON.parse(pricingPlans || '[]');
  const parsedAmenities = JSON.parse(amenities || '{}');
  if (!title || !propertyType || !listingType || !address || !city || !sellerName || !sellerEmail || !mobileNumber) {
    return res.status(400).json({ message: 'Please provide all essential property details.' });
  }

  try {
    const newProperty = new Property({
      title, propertyType, listingType, furnishing, bhkType, builtUpAreaSqft, carpetAreaSqft,
      propertyAge, possessionStatus, coverImage, galleryImages, floorPlan, walkthroughVideo,
      pricingPlans: parsedPricingPlans,
      address, city, pincode, nearbyLandmarks, googleMapsLink,
      parking, facing, waterSupply, amenities: parsedAmenities,
      ownershipType, reraNumber, reraRegistered, titleDeed, aadharPanCard,
      sellerName, sellerEmail, mobileNumber, preferredContactTime,
      // 'owner' field is intentionally left out for now
    });
    const createdProperty = await newProperty.save();
    res.status(201).json(createdProperty);
  } catch (error) {
    console.error('Error creating property:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: `Validation Error: ${error.message}` });
    }
    res.status(500).json({ message: 'Server Error: Could not create property' });
  }
};

// The update and delete controllers are removed for now as they require authentication.
// They will be added back when you implement a login/register system.

module.exports = {
  getProperties, getPropertyById, createProperty,
};