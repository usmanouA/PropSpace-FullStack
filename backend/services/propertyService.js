const propertyRepository = require('../repositories/propertyRepository');

const createProperty = async (data) => {
  // owner must be set by controller from req.user
  return propertyRepository.createProperty(data);
};

const getFeed = async (filters) => {
  return propertyRepository.findByFilters(filters);
};

const getById = async (id) => {
  return propertyRepository.findById(id);
};

const getByOwner = async (ownerId) => {
  return propertyRepository.findByOwner(ownerId);
};

const updateProperty = async (id, update, userId) => {
  const prop = await propertyRepository.findById(id);
  if (!prop) {
    const err = new Error('Property not found');
    err.status = 404;
    throw err;
  }

  if (prop.owner._id.toString() !== userId.toString()) {
    const err = new Error('Forbidden');
    err.status = 403;
    throw err;
  }

  return propertyRepository.updateById(id, update);
};

const deleteProperty = async (id, userId) => {
  const prop = await propertyRepository.findById(id);
  if (!prop) {
    const err = new Error('Property not found');
    err.status = 404;
    throw err;
  }

  if (prop.owner._id.toString() !== userId.toString()) {
    const err = new Error('Forbidden');
    err.status = 403;
    throw err;
  }

  return propertyRepository.deleteById(id);
};

module.exports = {
  createProperty,
  getFeed,
  getById,
  getByOwner,
  updateProperty,
  deleteProperty,
};
