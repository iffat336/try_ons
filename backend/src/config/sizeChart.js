/**
 * Size Chart Configuration
 * Mapping clothing types to size recommendations based on measurements
 */

const sizeChart = {
  kurta: {
    XS: { shoulderMin: 30, shoulderMax: 34, heightMin: 150, heightMax: 160 },
    S: { shoulderMin: 34, shoulderMax: 38, heightMin: 160, heightMax: 168 },
    M: { shoulderMin: 38, shoulderMax: 42, heightMin: 168, heightMax: 176 },
    L: { shoulderMin: 42, shoulderMax: 46, heightMin: 176, heightMax: 184 },
    XL: { shoulderMin: 46, shoulderMax: 50, heightMin: 184, heightMax: 192 },
    XXL: { shoulderMin: 50, shoulderMax: 54, heightMin: 192, heightMax: 200 },
  },
  shirt: {
    XS: { shoulderMin: 32, shoulderMax: 36, heightMin: 150, heightMax: 160 },
    S: { shoulderMin: 36, shoulderMax: 40, heightMin: 160, heightMax: 168 },
    M: { shoulderMin: 40, shoulderMax: 44, heightMin: 168, heightMax: 176 },
    L: { shoulderMin: 44, shoulderMax: 48, heightMin: 176, heightMax: 184 },
    XL: { shoulderMin: 48, shoulderMax: 52, heightMin: 184, heightMax: 192 },
    XXL: { shoulderMin: 52, shoulderMax: 56, heightMin: 192, heightMax: 200 },
  },
  saree: {
    XS: { shoulderMin: 28, shoulderMax: 32, heightMin: 145, heightMax: 155 },
    S: { shoulderMin: 32, shoulderMax: 36, heightMin: 155, heightMax: 165 },
    M: { shoulderMin: 36, shoulderMax: 40, heightMin: 165, heightMax: 175 },
    L: { shoulderMin: 40, shoulderMax: 44, heightMin: 175, heightMax: 185 },
    XL: { shoulderMin: 44, shoulderMax: 48, heightMin: 185, heightMax: 195 },
  },
  dress: {
    XS: { shoulderMin: 30, shoulderMax: 34, heightMin: 150, heightMax: 162 },
    S: { shoulderMin: 34, shoulderMax: 38, heightMin: 162, heightMax: 170 },
    M: { shoulderMin: 38, shoulderMax: 42, heightMin: 170, heightMax: 178 },
    L: { shoulderMin: 42, shoulderMax: 46, heightMin: 178, heightMax: 186 },
    XL: { shoulderMin: 46, shoulderMax: 50, heightMin: 186, heightMax: 194 },
  },
  tshirt: {
    XS: { shoulderMin: 32, shoulderMax: 36, heightMin: 150, heightMax: 160 },
    S: { shoulderMin: 36, shoulderMax: 40, heightMin: 160, heightMax: 168 },
    M: { shoulderMin: 40, shoulderMax: 44, heightMin: 168, heightMax: 176 },
    L: { shoulderMin: 44, shoulderMax: 48, heightMin: 176, heightMax: 184 },
    XL: { shoulderMin: 48, shoulderMax: 52, heightMin: 184, heightMax: 192 },
  },
};

/**
 * Body shape types for avatar generation
 * Maps measurement ranges to avatar parameters
 */
const bodyShapeCategories = {
  slim: {
    shoulderRange: [30, 38],
    weightFactor: 0.85,
    chest: 0.9,
    waist: 0.85,
    hips: 0.88,
  },
  athletic: {
    shoulderRange: [38, 44],
    weightFactor: 1.0,
    chest: 1.0,
    waist: 0.95,
    hips: 1.0,
  },
  curvy: {
    shoulderRange: [40, 48],
    weightFactor: 1.15,
    chest: 1.1,
    waist: 1.05,
    hips: 1.15,
  },
  plus: {
    shoulderRange: [48, 56],
    weightFactor: 1.3,
    chest: 1.25,
    waist: 1.2,
    hips: 1.3,
  },
};

module.exports = {
  sizeChart,
  bodyShapeCategories,
};
