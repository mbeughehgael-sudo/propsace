const express = require('express');
const {
  getAllProperties, getMyProperties, getPropertyById,
  createProperty, updateProperty, deleteProperty,
} = require('../controllers/propertyController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', getAllProperties);
router.get('/mine', protect, getMyProperties);
router.get('/:id', getPropertyById);
router.post('/', protect, createProperty);
router.put('/:id', protect, updateProperty);
router.delete('/:id', protect, deleteProperty);

module.exports = router;
