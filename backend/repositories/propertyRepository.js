const Property = require('../models/Property');

const createProperty = async (data) => {
  const prop = new Property(data);
  return prop.save();
};

const findById = async (id) => {
  return Property.findById(id).populate('owner', 'username email');
};

const findByOwner = async (ownerId) => {
  return Property.find({ owner: ownerId }).populate('owner', 'username email');
};

const updateById = async (id, update) => {
  return Property.findByIdAndUpdate(id, update, { new: true }).populate('owner', 'username email');
};

const deleteById = async (id) => {
  return Property.findByIdAndDelete(id);
};

const findByFilters = async (filters) => {
  const query = {};
  if (filters.city) query.city = filters.city;
  if (filters.minPrice || filters.maxPrice) {
    query.price = {};
    if (filters.minPrice) query.price.$gte = Number(filters.minPrice);
    if (filters.maxPrice) query.price.$lte = Number(filters.maxPrice);
  }

  return Property.find(query).populate('owner', 'username email');
};

module.exports = {
  createProperty,
  findById,
  findByOwner,
  updateById,
  deleteById,
  findByFilters,
};
