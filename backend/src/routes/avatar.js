/**
 * Avatar Routes
 * API endpoints for avatar generation and customization
 */

const express = require('express');
const router = express.Router();
const { determineBodyShape } = require('../controllers/sizingController');

/**
 * POST /api/avatar/generate
 * Generate avatar parameters based on user measurements
 */
router.post('/generate', (req, res) => {
  try {
    const { shoulder, height, gender = 'female', skinTone = 'medium' } = req.body;

    if (!shoulder || !height) {
      return res.status(400).json({
        error: 'Missing required fields: shoulder, height',
      });
    }

    const bodyShape = determineBodyShape(shoulder, height);

    // Generate avatar configuration
    const avatarConfig = {
      id: `avatar_${Date.now()}`,
      measurements: {
        shoulder,
        height,
      },
      bodyShape: bodyShape.bodyShape,
      bodyParameters: bodyShape.parameters,
      avatar3DConfig: {
        scale: calculateScale(shoulder, height),
        proportions: calculateProportions(bodyShape.parameters, height),
        gender,
        skinTone,
      },
      timestamp: new Date(),
    };

    res.json(avatarConfig);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/avatar/preview
 * Generate a preview with clothing on avatar
 */
router.post('/preview', (req, res) => {
  try {
    const {
      shoulder,
      height,
      clothingId,
      clothingSize,
      clothingColor,
      gender = 'female',
    } = req.body;

    if (!shoulder || !height || !clothingId) {
      return res.status(400).json({
        error: 'Missing required fields: shoulder, height, clothingId',
      });
    }

    const bodyShape = determineBodyShape(shoulder, height);

    const preview = {
      id: `preview_${Date.now()}`,
      avatar: {
        measurements: { shoulder, height },
        bodyShape: bodyShape.bodyShape,
        gender,
      },
      clothing: {
        id: clothingId,
        size: clothingSize || 'M',
        color: clothingColor,
      },
      visuals: {
        avatarModel: `/models/avatars/${bodyShape.bodyShape}_${gender}.glb`,
        clothingModel: `/models/${clothingId}.glb`,
      },
      timestamp: new Date(),
    };

    res.json(preview);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Helper: Calculate scale factor based on height
 */
function calculateScale(shoulder, height) {
  // Normalize height to standard (170cm = 1.0)
  const baseHeight = 170;
  return height / baseHeight;
}

/**
 * Helper: Calculate body proportions for 3D model
 */
function calculateProportions(bodyParams, height) {
  return {
    headHeight: height * 0.125, // ~12.5% of total height
    torsoHeight: height * 0.35,
    legHeight: height * 0.5,
    chestWidth: bodyParams.chest,
    waistWidth: bodyParams.waist,
    hipWidth: bodyParams.hips,
    shoulderWidth: bodyParams.shoulderRange?.[0] || 36, // Default shoulder width
  };
}

module.exports = router;
