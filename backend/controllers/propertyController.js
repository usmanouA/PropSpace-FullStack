const propertyService = require('../services/propertyService');

const createProperty = async (req, res) => {
  try {
    const { title, description, price, city, country, propertyType, imageUrls } = req.body;
    if (!title || !description || !price || !city || !country || !propertyType) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const data = {
      title,
      description,
      price,
      city,
      country,
      propertyType,
      imageUrls: Array.isArray(imageUrls) ? imageUrls : [],
      owner: req.user._id,
    };

    const prop = await propertyService.createProperty(data);
    return res.status(201).json(prop);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server Error' });
  }
};

const getFeed = async (req, res) => {
  try {
    const filters = {
      city: req.query.city,
      minPrice: req.query.minPrice,
      maxPrice: req.query.maxPrice,
    };

    const props = await propertyService.getFeed(filters);
    return res.status(200).json(props);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server Error' });
  }
};

const getMyListings = async (req, res) => {
  try {
    const props = await propertyService.getByOwner(req.user._id);
    return res.status(200).json(props);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server Error' });
  }
};

const getById = async (req, res) => {
  try {
    const prop = await propertyService.getById(req.params.id);
    if (!prop) return res.status(404).json({ message: 'Property not found' });
    return res.status(200).json(prop);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server Error' });
  }
};

const updateProperty = async (req, res) => {
  try {
    const update = req.body;
    const updated = await propertyService.updateProperty(req.params.id, update, req.user._id);
    return res.status(200).json(updated);
  } catch (err) {
    if (err.status === 404) return res.status(404).json({ message: err.message });
    if (err.status === 403) return res.status(403).json({ message: err.message });
    console.error(err);
    return res.status(500).json({ message: 'Server Error' });
  }
};

const deleteProperty = async (req, res) => {
  try {
    await propertyService.deleteProperty(req.params.id, req.user._id);
    return res.status(200).json({ message: 'Property deleted' });
  } catch (err) {
    if (err.status === 404) return res.status(404).json({ message: err.message });
    if (err.status === 403) return res.status(403).json({ message: err.message });
    console.error(err);
    return res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  createProperty,
  getFeed,
  getMyListings,
  getById,
  updateProperty,
  deleteProperty,
};
