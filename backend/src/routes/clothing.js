/**
 * Clothing Routes
 * API endpoints for managing clothing inventory and details
 */

const express = require('express');
const router = express.Router();

// Mock clothing database
const clothingDatabase = {
  kurta_001: {
    id: 'kurta_001',
    name: 'Classic Cotton Kurta',
    type: 'kurta',
    brand: 'IndianFashion',
    price: 1299,
    colors: ['white', 'navy', 'maroon'],
    available_sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    image: '/images/kurta_001.jpg',
    model3d: '/models/kurta_001.glb', // 3D model URL
    description: 'Comfortable cotton kurta perfect for casual wear',
  },
  shirt_001: {
    id: 'shirt_001',
    name: 'Premium Cotton Shirt',
    type: 'shirt',
    brand: 'FormalWear',
    price: 999,
    colors: ['white', 'light_blue', 'black'],
    available_sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    image: '/images/shirt_001.jpg',
    model3d: '/models/shirt_001.glb',
    description: 'Professional shirt for formal occasions',
  },
  dress_001: {
    id: 'dress_001',
    name: 'Elegant Evening Dress',
    type: 'dress',
    brand: 'ElegantWear',
    price: 2499,
    colors: ['black', 'red', 'gold'],
    available_sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: '/images/dress_001.jpg',
    model3d: '/models/dress_001.glb',
    description: 'Sophisticated dress for special events',
  },
  tshirt_001: {
    id: 'tshirt_001',
    name: 'Casual Cotton T-Shirt',
    type: 'tshirt',
    brand: 'CasualWear',
    price: 399,
    colors: ['red', 'blue', 'black', 'white', 'green'],
    available_sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: '/images/tshirt_001.jpg',
    model3d: '/models/tshirt_001.glb',
    description: 'Comfortable everyday t-shirt',
  },
};

/**
 * GET /api/clothing/list
 * Get all available clothing items
 */
router.get('/list', (req, res) => {
  try {
    const { type } = req.query;
    let items = Object.values(clothingDatabase);

    if (type) {
      items = items.filter(item => item.type === type.toLowerCase());
    }

    res.json({
      total: items.length,
      items,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/clothing/:id
 * Get specific clothing item details
 */
router.get('/:id', (req, res) => {
  try {
    const item = clothingDatabase[req.params.id];

    if (!item) {
      return res.status(404).json({ error: 'Clothing item not found' });
    }

    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/clothing/type/:type
 * Get all items of a specific type
 */
router.get('/type/:type', (req, res) => {
  try {
    const items = Object.values(clothingDatabase).filter(
      item => item.type === req.params.type.toLowerCase()
    );

    res.json({
      type: req.params.type,
      total: items.length,
      items,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
