/**
 * Sizing Logic Controller
 * Recommends dress sizes based on user measurements
 */

const { sizeChart, bodyShapeCategories } = require('../config/sizeChart');

/**
 * Recommend dress size based on clothing type and user measurements
 * @param {string} clothingType - Type of clothing (kurta, shirt, dress, etc.)
 * @param {number} shoulderSize - User's shoulder size in cm
 * @param {number} height - User's height in cm
 * @returns {object} - Recommended size and alternative sizes
 */
const recommendSize = (clothingType, shoulderSize, height) => {
  const clothing = sizeChart[clothingType.toLowerCase()];
  
  if (!clothing) {
    return {
      error: `Clothing type "${clothingType}" not found. Available types: ${Object.keys(sizeChart).join(', ')}`,
    };
  }

  const allSizes = Object.keys(clothing).sort();
  const matchedSizes = [];

  // Find sizes that match both shoulder and height ranges
  for (const size of allSizes) {
    const range = clothing[size];
    const shoulderMatch = shoulderSize >= range.shoulderMin && shoulderSize <= range.shoulderMax;
    const heightMatch = height >= range.heightMin && height <= range.heightMax;

    if (shoulderMatch && heightMatch) {
      matchedSizes.push({ size, match: 'perfect' });
    } else if (shoulderMatch || heightMatch) {
      matchedSizes.push({ size, match: 'partial' });
    }
  }

  // If no perfect match, find closest size
  let recommendedSize = matchedSizes.find(s => s.match === 'perfect')?.size;
  if (!recommendedSize) {
    recommendedSize = matchedSizes.find(s => s.match === 'partial')?.size;
  }
  if (!recommendedSize) {
    // Default to middle size
    recommendedSize = allSizes[Math.floor(allSizes.length / 2)];
  }

  // Get alternative sizes
  const recommendedIndex = allSizes.indexOf(recommendedSize);
  const alternatives = [
    recommendedIndex > 0 ? allSizes[recommendedIndex - 1] : null,
    recommendedIndex < allSizes.length - 1 ? allSizes[recommendedIndex + 1] : null,
  ].filter(Boolean);

  return {
    clothingType,
    measurements: { shoulder: shoulderSize, height },
    recommendedSize,
    alternativeSizes: alternatives,
    confidence: matchedSizes.length > 0 ? 'high' : 'medium',
    matchedSizes,
  };
};

/**
 * Determine body shape category based on measurements
 * @param {number} shoulderSize - User's shoulder size in cm
 * @param {number} height - User's height in cm
 * @returns {object} - Body shape category and parameters
 */
const determineBodyShape = (shoulderSize, height) => {
  let bodyType = 'athletic'; // default
  let score = 0;
  let selectedShape = null;

  for (const [shape, params] of Object.entries(bodyShapeCategories)) {
    const [min, max] = params.shoulderRange;
    if (shoulderSize >= min && shoulderSize <= max) {
      selectedShape = shape;
      break;
    }
  }

  if (!selectedShape) {
    // Find closest range
    let closestDiff = Infinity;
    for (const [shape, params] of Object.entries(bodyShapeCategories)) {
      const [min, max] = params.shoulderRange;
      const mid = (min + max) / 2;
      const diff = Math.abs(shoulderSize - mid);
      if (diff < closestDiff) {
        closestDiff = diff;
        selectedShape = shape;
      }
    }
  }

  const shapeParams = bodyShapeCategories[selectedShape];

  return {
    bodyShape: selectedShape,
    parameters: shapeParams,
    measurements: { shoulder: shoulderSize, height },
  };
};

/**
 * Get all available clothing types and their standard sizes
 * @returns {array} - List of clothing types with available sizes
 */
const getAvailableClothing = () => {
  return Object.entries(sizeChart).map(([type, sizes]) => ({
    type,
    availableSizes: Object.keys(sizes),
  }));
};

module.exports = {
  recommendSize,
  determineBodyShape,
  getAvailableClothing,
};
