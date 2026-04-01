# API Testing Guide & Integration Examples

## 🧪 Testing the API

### Prerequisites
- Postman or curl
- Backend running on `http://localhost:5000`

### Test Endpoints

#### 1. Health Check
```bash
curl http://localhost:5000/health
```

**Response:**
```json
{
  "status": "Backend is running",
  "timestamp": "2024-04-01T10:30:00.000Z"
}
```

#### 2. Get Clothing Types
```bash
curl http://localhost:5000/api/sizing/clothing-types
```

**Response:**
```json
[
  {
    "type": "kurta",
    "availableSizes": ["XS", "S", "M", "L", "XL", "XXL"]
  },
  {
    "type": "shirt",
    "availableSizes": ["XS", "S", "M", "L", "XL", "XXL"]
  }
]
```

#### 3. Get Size Recommendation
```bash
curl -X POST http://localhost:5000/api/sizing/recommend \
  -H "Content-Type: application/json" \
  -d '{
    "clothingType": "kurta",
    "shoulder": 38,
    "height": 170
  }'
```

**Response:**
```json
{
  "clothingType": "kurta",
  "measurements": {
    "shoulder": 38,
    "height": 170
  },
  "recommendedSize": "M",
  "alternativeSizes": ["S", "L"],
  "confidence": "high",
  "matchedSizes": [
    {
      "size": "M",
      "match": "perfect"
    }
  ]
}
```

#### 4. Get Body Shape
```bash
curl -X POST http://localhost:5000/api/sizing/body-shape \
  -H "Content-Type: application/json" \
  -d '{
    "shoulder": 38,
    "height": 170
  }'
```

**Response:**
```json
{
  "bodyShape": "athletic",
  "parameters": {
    "shoulderRange": [38, 44],
    "weightFactor": 1.0,
    "chest": 1.0,
    "waist": 0.95,
    "hips": 1.0
  },
  "measurements": {
    "shoulder": 38,
    "height": 170
  }
}
```

#### 5. Get All Clothing
```bash
curl http://localhost:5000/api/clothing/list
```

#### 6. Get Clothing by Type
```bash
curl http://localhost:5000/api/clothing/type/kurta
```

**Response:**
```json
{
  "type": "kurta",
  "total": 1,
  "items": [
    {
      "id": "kurta_001",
      "name": "Classic Cotton Kurta",
      "type": "kurta",
      "brand": "IndianFashion",
      "price": 1299,
      "colors": ["white", "navy", "maroon"],
      "available_sizes": ["XS", "S", "M", "L", "XL", "XXL"],
      "image": "/images/kurta_001.jpg",
      "model3d": "/models/kurta_001.glb",
      "description": "Comfortable cotton kurta perfect for casual wear"
    }
  ]
}
```

#### 7. Get Avatar Configuration
```bash
curl -X POST http://localhost:5000/api/avatar/generate \
  -H "Content-Type: application/json" \
  -d '{
    "shoulder": 38,
    "height": 170,
    "gender": "female",
    "skinTone": "medium"
  }'
```

**Response:**
```json
{
  "id": "avatar_1234567890",
  "measurements": {
    "shoulder": 38,
    "height": 170
  },
  "bodyShape": "athletic",
  "bodyParameters": {
    "shoulderRange": [38, 44],
    "weightFactor": 1.0,
    "chest": 1.0,
    "waist": 0.95,
    "hips": 1.0
  },
  "avatar3DConfig": {
    "scale": 1.0,
    "proportions": {
      "headHeight": 21.25,
      "torsoHeight": 59.5,
      "legHeight": 85,
      "chestWidth": 1.0,
      "waistWidth": 0.95,
      "hipWidth": 1.0,
      "shoulderWidth": 38
    },
    "gender": "female",
    "skinTone": "medium"
  },
  "timestamp": "2024-04-01T10:30:00.000Z"
}
```

## 🔗 E-Commerce Integration Examples

### Integration with Shopify

#### 1. Add Custom Liquid to Product Page
```liquid
<div id="tryon-widget" class="tryon-container">
  <button id="open-tryon" class="button">Virtual Try-On</button>
</div>

<script>
  document.getElementById('open-tryon').addEventListener('click', function() {
    // Load modal with try-on feature
    fetch('/.netlify/functions/tryon')
      .then(response => response.text())
      .then(html => {
        // Inject modal HTML and styles
        document.body.insertAdjacentHTML('beforeend', html);
      });
  });
</script>
```

#### 2. Shopify App Integration
```javascript
// shopify-app.js
const shopify = require('@shopify/shopify-api');

router.post('/api/recommendation', async (req, res) => {
  const { productId, shoulder, height } = req.body;
  
  // Call your try-on API
  const recommendation = await fetch('http://localhost:5000/api/sizing/recommend', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      clothingType: 'kurta',
      shoulder,
      height
    })
  }).then(r => r.json());
  
  // Update Shopify variant
  const shopifyProduct = await shopify.rest.Product.find({
    session: req.session,
    id: productId,
  });
  
  res.json({ 
    recommendation,
    suggestedVariant: recommendation.recommendedSize 
  });
});
```

### Integration with WooCommerce

#### 1. Custom WordPress Plugin
```php
<?php
/**
 * Plugin Name: Virtual Try-On for WooCommerce
 * Description: Add 3D avatar try-on feature
 */

add_action('wp_enqueue_scripts', 'tryon_enqueue_scripts');

function tryon_enqueue_scripts() {
  if (is_product()) {
    wp_enqueue_script('react', 'https://cdn.jsdelivr.net/npm/react@18/umd/react.production.min.js');
    wp_enqueue_script('tryon-widget', plugins_url('js/try-on-widget.js', __FILE__));
    wp_localize_script('tryon-widget', 'tryOnConfig', array(
      'apiUrl' => 'http://localhost:5000/api',
      'productId' => get_the_ID()
    ));
  }
}

add_action('woocommerce_after_single_product_summary', 'tryon_add_widget', 15);

function tryon_add_widget() {
  echo '<div id="tryon-root" class="tryon-widget"></div>';
}
```

#### 2. WooCommerce REST API Extension
```php
<?php
add_action('rest_api_init', function() {
  register_rest_route('wc-tryon/v1', '/recommend', array(
    'methods' => 'POST',
    'callback' => 'tryon_get_recommendation',
    'permission_callback' => '__return_true'
  ));
});

function tryon_get_recommendation($request) {
  $params = $request->get_json_params();
  
  $response = wp_remote_post('http://localhost:5000/api/sizing/recommend', array(
    'body' => json_encode($params),
    'headers' => array('Content-Type' => 'application/json'),
  ));
  
  return new WP_REST_Response(
    json_decode(wp_remote_retrieve_body($response))
  );
}
```

### Integration with Custom React E-commerce

#### 1. Product Page Component
```jsx
import React, { useState } from 'react';
import TryOnModal from './TryOnModal';
import api from '../services/api';

const ProductPage = ({ product }) => {
  const [showTryOn, setShowTryOn] = useState(false);
  const [recommendation, setRecommendation] = useState(null);

  const handleTryOn = async (measurements) => {
    const rec = await api.post('/sizing/recommend', {
      clothingType: product.category,
      ...measurements
    });
    setRecommendation(rec.data);
  };

  return (
    <div className="product-page">
      <div className="product-info">
        <h1>{product.name}</h1>
        <button onClick={() => setShowTryOn(true)}>
          🥽 Try It On
        </button>
      </div>

      {showTryOn && (
        <TryOnModal 
          product={product}
          onRecommendation={handleTryOn}
          recommendation={recommendation}
          onClose={() => setShowTryOn(false)}
        />
      )}
    </div>
  );
};

export default ProductPage;
```

#### 2. Simplified Try-On Widget
```jsx
import React, { useState } from 'react';
import AvatarViewer from '../3d/AvatarViewer';
import api from '../services/api';

const TryOnWidget = ({ productId, onAddToCart }) => {
  const [step, setStep] = useState('measurements'); // measurements, avatar, clothing
  const [measurements, setMeasurements] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);

  const handleGetRecommendation = async (m) => {
    setMeasurements(m);
    setStep('avatar');
  };

  const handleAddToCart = () => {
    onAddToCart({
      productId,
      size: selectedSize,
      measurements
    });
  };

  return (
    <div className="tryon-widget">
      {step === 'measurements' && (
        <MeasurementForm onSubmit={handleGetRecommendation} />
      )}
      {step === 'avatar' && (
        <>
          <AvatarViewer measurements={measurements} />
          <button onClick={() => setStep('clothing')}>Next</button>
        </>
      )}
      {step === 'clothing' && (
        <>
          <SizeSelector 
            onSelect={setSelectedSize} 
          />
          <button onClick={handleAddToCart}>Add to Cart</button>
        </>
      )}
    </div>
  );
};
```

### Integration with BigCommerce

#### 1. Stencil Theme Integration
```javascript
// assets/js/try-on.js
export default function TryOn() {
  const apiUrl = 'http://localhost:5000/api';
  
  async function getSizeRecommendation(clothingType, shoulder, height) {
    const response = await fetch(`${apiUrl}/sizing/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clothingType, shoulder, height })
    });
    
    const data = await response.json();
    displayRecommendation(data);
  }
  
  function displayRecommendation(recommendation) {
    const element = document.querySelector('[data-tryon-result]');
    element.innerHTML = `
      <div class="recommendation">
        <h3>Recommended Size: ${recommendation.recommendedSize}</h3>
        <p>Alternatives: ${recommendation.alternativeSizes.join(', ')}</p>
        <p>Confidence: ${recommendation.confidence}</p>
      </div>
    `;
  }
  
  return { getSizeRecommendation };
}
```

### Integration with Magento 2

#### 1. Custom Module
```php
<?php
namespace TryOn\Widget\Model;

class RecommendationService {
    
    private $httpClient;
    
    public function __construct(\Magento\Framework\HTTP\Client\Curl $curl) {
        $this->httpClient = $curl;
    }
    
    public function getRecommendation($clothingType, $shoulder, $height) {
        $url = 'http://localhost:5000/api/sizing/recommend';
        
        $this->httpClient->post($url, [
            'clothingType' => $clothingType,
            'shoulder' => $shoulder,
            'height' => $height
        ]);
        
        return json_decode($this->httpClient->getBody(), true);
    }
}
```

## 🧬 API Response Validation

### Schema Validation (JSON Schema)
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "recommendedSize": {
      "type": "string",
      "enum": ["XS", "S", "M", "L", "XL", "XXL"]
    },
    "confidence": {
      "type": "string",
      "enum": ["high", "medium", "low"]
    },
    "measurements": {
      "type": "object",
      "properties": {
        "shoulder": { "type": "number", "minimum": 20, "maximum": 60 },
        "height": { "type": "number", "minimum": 140, "maximum": 220 }
      }
    }
  },
  "required": ["recommendedSize", "confidence", "measurements"]
}
```

## 📊 Testing Scenarios

### Test Case 1: Standard Size Recommendation
```
Input:  clothingType="kurta", shoulder=38, height=170
Expected Output: recommendedSize="M", confidence="high"
Actual Output: [Run test]
Status: ✅ PASS / ❌ FAIL
```

### Test Case 2: Edge Case - Very Tall Person
```
Input:  clothingType="kurta", shoulder=42, height=195
Expected: Larger size recommendation (L or XL)
Actual: [Run test]
Status: ✅ PASS / ❌ FAIL
```

### Test Case 3: Invalid Input
```
Input:  clothingType="invalid_type", shoulder=38, height=170
Expected: 404 error response
Actual: [Run test]
Status: ✅ PASS / ❌ FAIL
```

### Test Case 4: Performance Test
```
Request: GET /api/clothing/list with 1000 items
Expected Response Time: < 500ms
Actual: [Measure]
Status: ✅ PASS / ❌ FAIL
```

## 🔄 Batch Testing with cURL

```bash
#!/bin/bash

# Test script: test-api.sh

API_URL="http://localhost:5000/api"

echo "Testing Sizing API..."

# Test 1
curl -X POST $API_URL/sizing/recommend \
  -H "Content-Type: application/json" \
  -d '{"clothingType":"kurta","shoulder":38,"height":170}' \
  | jq .

# Test 2
curl -X POST $API_URL/sizing/recommend \
  -H "Content-Type: application/json" \
  -d '{"clothingType":"shirt","shoulder":42,"height":180}' \
  | jq .

# Test 3
curl -X POST $API_URL/sizing/body-shape \
  -H "Content-Type: application/json" \
  -d '{"shoulder":38,"height":170}' \
  | jq .

echo "Testing Clothing API..."

curl $API_URL/clothing/list | jq .

curl $API_URL/clothing/type/kurta | jq .

echo "All tests completed!"
```

## 🚀 Load Testing with Apache Bench

```bash
# Test concurrent requests
ab -c 10 -n 1000 http://localhost:5000/api/clothing/list

# Test with POST data
ab -c 10 -n 500 -p data.json -T application/json http://localhost:5000/api/sizing/recommend
```

Where `data.json`:
```json
{"clothingType":"kurta","shoulder":38,"height":170}
```

## 🔐 Security Testing

### SQL Injection Test (if using database)
```bash
curl -X POST http://localhost:5000/api/sizing/recommend \
  -H "Content-Type: application/json" \
  -d '{"clothingType":"kurta\'; DROP TABLE sizes; --","shoulder":38,"height":170}'
```

Expected: Input validation error, not database error

### XSS Prevention Test
```bash
curl -X POST http://localhost:5000/api/clothing/list \
  -H "Content-Type: application/json" \
  -d '{"search":"<script>alert(1)</script>"}'
```

Expected: Sanitized output or error

## 📱 Testing on Mobile

```javascript
// Test responsive API integration
const isMobile = window.innerWidth < 768;

if (isMobile) {
  api.get('/clothing/list?limit=5') // Return fewer items
} else {
  api.get('/clothing/list?limit=20')
}
```

## 📈 Monitoring & Debugging

### Browser DevTools Console
```javascript
// Log all API requests
const originalFetch = window.fetch;
window.fetch = (...args) => {
  console.log('API Request:', args[0]);
  return originalFetch(...args).then(response => {
    console.log('API Response:', response.status);
    return response;
  });
};
```

### Network Inspection
- Use Chrome DevTools Network tab
- Check response headers and timing
- Verify Content-Type and CORS headers
