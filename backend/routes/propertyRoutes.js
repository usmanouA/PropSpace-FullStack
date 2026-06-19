const express = require('express');
const router = express.Router();
const propertyController = require('../controllers/propertyController');
const authMiddleware = require('../middleware/authMiddleware');

// Public feed
router.get('/', propertyController.getFeed);

// Protected routes
router.post('/', authMiddleware, propertyController.createProperty);
router.get('/my-listings', authMiddleware, propertyController.getMyListings);
router.put('/:id', authMiddleware, propertyController.updateProperty);
router.delete('/:id', authMiddleware, propertyController.deleteProperty);

// Get property by id (should be after other routes to avoid param conflicts)
router.get('/:id', propertyController.getById);

module.exports = router;
