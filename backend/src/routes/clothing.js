/**
 * Clothing Routes
 * API endpoints for managing clothing inventory and details
 */

const express = require('express');
const router = express.Router();

// Mock clothing database - PREMIUM COLLECTION
const clothingDatabase = {
  // ========== PREMIUM KURTIS ==========
  kurta_001: {
    id: 'kurta_001',
    name: 'Luxe Cotton Kurta - Ivory',
    type: 'kurta',
    brand: 'IndianFashion Couture',
    price: 1999,
    originalPrice: 2999,
    rating: 4.8,
    reviews: 324,
    colors: ['ivory', 'navy', 'burgundy', 'sage_green'],
    available_sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    image: 'https://images.unsplash.com/photo-1555274723-f94fdf3a8f1e?w=500&h=600&fit=crop',
    model3d: '/models/kurta_001.glb',
    description: 'Premium hand-embroidered cotton kurta with traditional patterns. Perfect for casual and semi-formal occasions.',
    material: '100% Pure Cotton, Hand-embroidered',
    care: 'Gentle wash, dry clean recommended',
    features: ['Hand-embroidered', 'Breathable', 'Premium fabric', 'Traditional design'],
  },
  kurta_002: {
    id: 'kurta_002',
    name: 'Ethnic Silk Blend Kurta',
    type: 'kurta',
    brand: 'Silk & Style',
    price: 2499,
    originalPrice: 3999,
    rating: 4.9,
    reviews: 512,
    colors: ['coral', 'teal', 'maroon', 'cream'],
    available_sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1621293954908-48416bd8575a?w=500&h=600&fit=crop',
    model3d: '/models/kurta_002.glb',
    description: 'Exquisite silk-cotton blend kurta with zari work. A statement piece for festive occasions.',
    material: '80% Silk, 20% Cotton, Zari embellishment',
    care: 'Dry clean only',
    features: ['Zari work', 'Silk blend', 'Festive wear', 'Premium craftsmanship'],
  },

  // ========== PREMIUM DRESSES ==========
  dress_001: {
    id: 'dress_001',
    name: 'Midnight Elegance Gown',
    type: 'dress',
    brand: 'LuxeWear Collections',
    price: 4999,
    originalPrice: 7999,
    rating: 5.0,
    reviews: 189,
    colors: ['black', 'navy', 'burgundy', 'forest_green'],
    available_sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1595777707802-441dc03bfa60?w=500&h=600&fit=crop',
    model3d: '/models/dress_001.glb',
    description: 'Stunning evening gown crafted from premium jersey fabric. Features a flattering silhouette with delicate beading.',
    material: 'Premium Jersey with Swarovski beading',
    care: 'Dry clean only',
    features: ['Swarovski beaded', 'Premium jersey', 'Evening wear', 'Designer collection'],
  },
  dress_002: {
    id: 'dress_002',
    name: 'Floral Romance Midi Dress',
    type: 'dress',
    brand: 'Botanical Fashion',
    price: 2799,
    originalPrice: 4299,
    rating: 4.7,
    reviews: 456,
    colors: ['floral_pink', 'floral_blue', 'floral_green', 'white'],
    available_sizes: ['XS', 'S', 'M', 'L'],
    image: 'https://images.unsplash.com/photo-1612406782180-6f0b6cd5d519?w=500&h=600&fit=crop',
    model3d: '/models/dress_002.glb',
    description: 'Elegant midi dress with botanical print. Perfect for brunch, parties, or casual outings.',
    material: '100% Premium Cotton Blend',
    care: 'Machine wash cold',
    features: ['Botanical print', 'Comfortable fit', 'Versatile', 'Breathable material'],
  },

  // ========== PREMIUM SHIRTS ==========
  shirt_001: {
    id: 'shirt_001',
    name: 'Executive Oxford Shirt',
    type: 'shirt',
    brand: 'Premium Formalwear',
    price: 1899,
    originalPrice: 2999,
    rating: 4.6,
    reviews: 234,
    colors: ['white', 'light_blue', 'pale_pink', 'charcoal'],
    available_sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    image: 'https://images.unsplash.com/photo-1596215889749-d5a6e19e2f96?w=500&h=600&fit=crop',
    model3d: '/models/shirt_001.glb',
    description: 'Premium oxford cloth shirt with mother-of-pearl buttons. Ideal for corporate and formal wear.',
    material: 'Premium Oxford Cotton',
    care: 'Machine wash, iron required',
    features: ['Mother-of-pearl buttons', 'Oxford cloth', 'Formal wear', 'Wrinkle resistant'],
  },
  shirt_002: {
    id: 'shirt_002',
    name: 'Casual Linen Shirt',
    type: 'shirt',
    brand: 'Summer Collection',
    price: 1599,
    originalPrice: 2499,
    rating: 4.5,
    reviews: 178,
    colors: ['cream', 'sage', 'terracotta', 'denim'],
    available_sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1615886041774-25b893d3a3a8?w=500&h=600&fit=crop',
    model3d: '/models/shirt_002.glb',
    description: 'Lightweight linen shirt perfect for warm weather. Premium quality with natural texture.',
    material: '100% Premium Linen',
    care: 'Machine wash, natural linen wrinkles are normal',
    features: ['100% Linen', 'Breathable', 'Lightweight', 'Summer essential'],
  },

  // ========== PREMIUM T-SHIRTS ==========
  tshirt_001: {
    id: 'tshirt_001',
    name: 'Organic Cotton Premium Tee',
    type: 'tshirt',
    brand: 'Eco Fashion',
    price: 799,
    originalPrice: 1299,
    rating: 4.7,
    reviews: 892,
    colors: ['black', 'white', 'grey', 'navy', 'forest_green'],
    available_sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop',
    model3d: '/models/tshirt_001.glb',
    description: 'Premium organic cotton t-shirt. Soft, durable, and eco-friendly. Perfect for everyday wear.',
    material: '100% Organic Cotton',
    care: 'Machine wash cold',
    features: ['Organic cotton', 'Eco-friendly', 'Soft fabric', 'Durable'],
  },
  tshirt_002: {
    id: 'tshirt_002',
    name: 'Designer Graphic Tee',
    type: 'tshirt',
    brand: 'Art Wear Studios',
    price: 899,
    originalPrice: 1499,
    rating: 4.4,
    reviews: 456,
    colors: ['black', 'navy', 'charcoal', 'earth_brown'],
    available_sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb12dd?w=500&h=600&fit=crop',
    model3d: '/models/tshirt_002.glb',
    description: 'Premium t-shirt with artistic graphic design. Made from high-quality cotton with professional printing.',
    material: '100% Ultra-soft Cotton',
    care: 'Machine wash, turn inside out before washing',
    features: ['Artistic design', 'Professional print', 'Premium cotton', 'Statement piece'],
  },

  // ========== PREMIUM SAREES ==========
  saree_001: {
    id: 'saree_001',
    name: 'Silk Banarasi Saree',
    type: 'saree',
    brand: 'Royal Heritage',
    price: 5999,
    originalPrice: 9999,
    rating: 5.0,
    reviews: 267,
    colors: ['cream_gold', 'crimson_gold', 'teal_gold', 'maroon_gold'],
    available_sizes: ['S', 'M', 'L'],
    image: 'https://images.unsplash.com/photo-1586512200907-e4dff1d42d38?w=500&h=600&fit=crop',
    model3d: '/models/saree_001.glb',
    description: 'Authentic Banarasi silk saree with traditional zari work. Perfect for weddings and special occasions.',
    material: 'Pure Banarasi Silk with Zari embroidery',
    care: 'Dry clean only',
    features: ['Pure Banarasi silk', 'Zari work', 'Traditional', 'Wedding wear'],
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
