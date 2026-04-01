/**
 * Sizing Routes
 * API endpoints for size recommendations and body shape analysis
 */

const express = require('express');
const router = express.Router();
const {
  recommendSize,
  determineBodyShape,
  getAvailableClothing,
} = require('../controllers/sizingController');

/**
 * POST /api/sizing/recommend
 * Get size recommendation based on clothing type and measurements
 */
router.post('/recommend', (req, res) => {
  try {
    const { clothingType, shoulder, height } = req.body;

    if (!clothingType || !shoulder || !height) {
      return res.status(400).json({
        error: 'Missing required fields: clothingType, shoulder, height',
      });
    }

    if (shoulder < 20 || shoulder > 60 || height < 140 || height > 220) {
      return res.status(400).json({
        error: 'Invalid measurements. Shoulder (20-60cm) and Height (140-220cm)',
      });
    }

    const recommendation = recommendSize(clothingType, shoulder, height);
    res.json(recommendation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/sizing/body-shape
 * Determine body shape category and parameters
 */
router.post('/body-shape', (req, res) => {
  try {
    const { shoulder, height } = req.body;

    if (!shoulder || !height) {
      return res.status(400).json({
        error: 'Missing required fields: shoulder, height',
      });
    }

    const bodyShape = determineBodyShape(shoulder, height);
    res.json(bodyShape);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/sizing/clothing-types
 * Get all available clothing types and their sizes
 */
router.get('/clothing-types', (req, res) => {
  try {
    const clothing = getAvailableClothing();
    res.json(clothing);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
