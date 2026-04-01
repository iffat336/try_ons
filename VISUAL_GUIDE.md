# Virtual Try-On System - Visual Guide

```
╔═══════════════════════════════════════════════════════════════════════════╗
║                   VIRTUAL TRY-ON SYSTEM - DATA FLOW                       ║
╚═══════════════════════════════════════════════════════════════════════════╝

┌─────────────────────────────────────────────────────────────────────────┐
│  USER INTERFACE (React)                                                 │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────────────────┐    ┌──────────────────────────┐          │
│  │   Input Form              │    │   Avatar Viewer          │          │
│  ├──────────────────────────┤    ├──────────────────────────┤          │
│  │ ⊙ Shoulder: [======]     │    │  ┌────────────────────┐  │          │
│  │ ⊙ Height:   [======]     │    │  │                    │  │          │
│  │ ⊙ Clothing: [Kurta ▼]    │    │  │     👤 Avatar      │  │          │
│  │ ⊙ Gender:   [Female ▼]   │    │  │                    │  │          │
│  │                          │    │  │                    │  │          │
│  │ [Get Recommendation]     │    │  │                    │  │          │
│  └──────────────────────────┘    │  └────────────────────┘  │          │
│           │                       │                          │          │
│           ▼                       │                          │          │
│  ┌──────────────────────────┐    │                          │          │
│  │ Size Recommendation      │    │                          │          │
│  ├──────────────────────────┤    │                          │          │
│  │  ○ Recommended: [M]      │    │  Controls:              │          │
│  │  ○ Alternatives: S, L    │    │  ↻ Rotate Avatar        │          │
│  │  ○ Confidence: High ✓    │    │  🎨 Select Colors       │          │
│  │                          │    │  📏 Try Sizes           │          │
│  └──────────────────────────┘    └──────────────────────────┘          │
│           │                                                              │
│           ▼                                                              │
│  ┌──────────────────────────┐                                          │
│  │ Clothing Selector        │                                          │
│  ├──────────────────────────┤                                          │
│  │  [Kurta #1]  [Kurta #2]  │                                          │
│  │  ○ Colors ●● ○ Colors ●● │                                          │
│  │  Sizes: S M L  Sizes: S M │                                          │
│  │  Price ₹1299  Price ₹999  │                                          │
│  └──────────────────────────┘                                          │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
                          │
                          │ HTTP API Calls
                          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  BACKEND API (Node.js Express)                                          │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  REQUEST 1: POST /api/sizing/recommend                                  │
│  {                                                                       │
│    "clothingType": "kurta",                                             │
│    "shoulder": 38,                                                      │
│    "height": 170                                                        │
│  }                                                                       │
│           │                                                              │
│           ▼                                                              │
│  ┌─────────────────────────────────┐                                   │
│  │ sizingController.recommendSize  │                                    │
│  │                                 │                                    │
│  │ 1. Lookup sizeChart["kurta"]    │                                    │
│  │ 2. Match ranges:                │                                    │
│  │    - M: shoulder 38-42, height  │                                    │
│  │    - Returns [S, M, L] matches  │                                    │
│  │ 3. Calculate confidence         │                                    │
│  │ 4. Return "M" as primary        │                                    │
│  └─────────────────────────────────┘                                   │
│           │                                                              │
│           ▼                                                              │
│  RESPONSE 1:                                                             │
│  {                                                                       │
│    "recommendedSize": "M",                                              │
│    "alternativeSizes": ["S", "L"],                                      │
│    "confidence": "high"                                                 │
│  }                                                                       │
│                                                                          │
│  REQUEST 2: POST /api/sizing/body-shape                                │
│  {                                                                       │
│    "shoulder": 38,                                                      │
│    "height": 170                                                        │
│  }                                                                       │
│           │                                                              │
│           ▼                                                              │
│  ┌─────────────────────────────────┐                                   │
│  │ sizingController.determineBodyS │                                   │
│  │                                 │                                   │
│  │ 1. Check shoulder range         │                                   │
│  │    38 falls in [38-44] = athletic                                   │
│  │ 2. Calculate proportions        │                                   │
│  │ 3. Return body parameters       │                                   │
│  └─────────────────────────────────┘                                   │
│           │                                                              │
│           ▼                                                              │
│  RESPONSE 2:                                                             │
│  {                                                                       │
│    "bodyShape": "athletic",                                             │
│    "parameters": {                                                      │
│      "chest": 1.0,                                                      │
│      "waist": 0.95,                                                     │
│      "hips": 1.0                                                        │
│    }                                                                     │
│  }                                                                       │
│                                                                          │
│  REQUEST 3: GET /api/clothing/type/kurta                               │
│           │                                                              │
│           ▼                                                              │
│  ┌─────────────────────────────────┐                                   │
│  │ clothingRoutes.getClothingByType │                                  │
│  │                                 │                                   │
│  │ 1. Filter clothingDatabase      │                                   │
│  │ 2. Return kurta items           │                                   │
│  │ 3. Include: colors, sizes,      │                                   │
│  │    price, brand, 3D models      │                                   │
│  └─────────────────────────────────┘                                   │
│           │                                                              │
│           ▼                                                              │
│  RESPONSE 3:                                                             │
│  {                                                                       │
│    "type": "kurta",                                                     │
│    "items": [                                                           │
│      {                                                                  │
│        "id": "kurta_001",                                               │
│        "name": "Classic Cotton Kurta",                                  │
│        "colors": ["white", "navy", "maroon"],                           │
│        "available_sizes": ["XS", "S", "M", "L", "XL", "XXL"],          │
│        "price": 1299                                                    │
│      }                                                                  │
│    ]                                                                    │
│  }                                                                       │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
                          │
                          │ Responses merged
                          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  3D RENDERING (Three.js)                                                │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  AvatarBuilder.createAvatarGeometry()                                   │
│  └─ Input: measurements, bodyShape parameters                           │
│     Output: THREE.Group with body parts                                 │
│                                                                          │
│  ┌────────────────────────────────────┐                                │
│  │  Create Head                        │                               │
│  │  SphereGeometry(radius 0.15*scale)  │                               │
│  └────────────────────────────────────┘                                │
│           │                                                              │
│           ▼ Position: y = 0.85 * scale                                  │
│  ┌────────────────────────────────────┐                                │
│  │  Create Torso Group                 │                               │
│  │  ├─ Chest    BoxGeometry            │                               │
│  │  ├─ Waist    BoxGeometry            │                               │
│  │  └─ Hips     BoxGeometry            │                               │
│  │                                     │                               │
│  │  Apply scale factors:               │                               │
│  │  width *= bodyParams.chest          │                               │
│  │  width *= bodyParams.waist          │                               │
│  │  width *= bodyParams.hips           │                               │
│  └────────────────────────────────────┘                                │
│           │                                                              │
│           ▼ Position: y = 0.35 * scale                                  │
│  ┌────────────────────────────────────┐                                │
│  │  Create Arms & Legs                 │                               │
│  │  ├─ Left Arm                        │                               │
│  │  ├─ Right Arm                       │                               │
│  │  ├─ Left Leg                        │                               │
│  │  └─ Right Leg                       │                               │
│  │                                     │                               │
│  │  CylinderGeometry for realism       │                               │
│  │  Proper positioning & rotation      │                               │
│  └────────────────────────────────────┘                                │
│           │                                                              │
│           ▼                                                              │
│  ┌────────────────────────────────────┐                                │
│  │  Add to Scene                       │                               │
│  │  ├─ Lighting (ambient + directional)                                │
│  │  ├─ Camera positioning              │                               │
│  │  ├─ WebGL Renderer setup            │                               │
│  │  └─ Animation loop                  │                               │
│  │     requestAnimationFrame() {        │                               │
│  │       avatarGroup.rotation.y += 0.005                               │
│  │       renderer.render(scene, camera)                                │
│  │     }                                │                               │
│  └────────────────────────────────────┘                                │
│           │                                                              │
│           ▼                                                              │
│  ┌────────────────────────────────────┐                                │
│  │  User Selects Clothing              │                               │
│  │                                     │                               │
│  │  Create clothing geometry:          │                               │
│  │  - CylinderGeometry for shirt       │                               │
│  │ - Or load from 3D model (GLB)      │                               │
│  │                                     │                               │
│  │  Apply color selection              │                               │
│  │  Add to avatarGroup                 │                               │
│  │                                     │                               │
│  │  Re-render in animation loop        │                               │
│  └────────────────────────────────────┘                                │
│           │                                                              │
│           ▼                                                              │
│     Display on Canvas 🖼️                                               │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

## 📊 Component Interaction Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                         App.js                               │
│                     (State Manager)                          │
└──────────────────────────────────────────────────────────────┘
              │                               │
              │                               │
      ┌───────▼──────┐            ┌──────────▼─────────┐
      │ UserInputForm │            │   AvatarViewer      │
      │               │            │                    │
      │ • Input range │ ────────►  │ • Three.js Scene   │
      │ • Triggers API│ Sends data │ • Avatar Display   │
      │ • Validates   │────────►   │ • Dynamic Update   │
      └───────┬──────┘ Measurements└───────▲────────────┘
              │                            │
              │                            │
      ┌───────▼─────────────────┐         │
      │  SizeRecommendation     │         │
      │                         │         │
      │ • Display recommended   │─────────┘
      │ • Show alternatives     │ Updates avatar
      │ • Confidence badge      │ when clothing selected
      └───────┬─────────────────┘
              │
              │
      ┌───────▼──────────────────┐
      │  ClothingSelector        │
      │                          │
      │ • Fetch items by type    │
      │ • Display options        │
      │ • Select color & size    │
      │ • Trigger avatar update  │
      └──────────────────────────┘
```

## 🔄 State Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│  Redux-like State (in App.js)                               │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  userMeasurements = {                                       │
│    shoulder: 38,                                            │
│    height: 170,                                             │
│    gender: 'female',                                        │
│    clothingType: 'kurta'                                    │
│  }                                                          │
│                                                              │
│  recommendedSize = {                                        │
│    recommendedSize: 'M',                                    │
│    alternativeSizes: ['S', 'L'],                            │
│    confidence: 'high'                                       │
│  }                                                          │
│                                                              │
│  bodyShape = {                                              │
│    bodyShape: 'athletic',                                   │
│    parameters: { chest: 1.0, waist: 0.95, ... }            │
│  }                                                          │
│                                                              │
│  selectedClothing = {                                       │
│    id: 'kurta_001',                                         │
│    color: 'navy',                                           │
│    size: 'M',                                               │
│    price: 1299                                              │
│  }                                                          │
│                                                              │
└─────────────────────────────────────────────────────────────┘
              │
              │ Props passed to children
              ▼
      ┌──────────────────┐
      │  Components      │
      │  Read state and  │
      │  Trigger updates │
      └──────────────────┘
```

## 🎯 User Journey

```
START
  ↓
  ├─► Visit Try-On Feature
  ↓
  ├─► See Input Form
  │
  ├─► Enter Measurements
  │   • Shoulder size (slider)
  │   • Height (slider)
  │   • Select clothing type
  │   • Choose gender
  │
  ├─► Click "Get Recommendation"
  │
  ├─► [Backend Processing]
  │   ├─► Recommend Size
  │   └─► Analyze Body Shape
  │
  ├─► See Results
  │   ├─► Size recommendation displayed
  │   ├─► Confidence indicator
  │   ├─► Alternative sizes shown
  │   └─► 3D Avatar generated
  │
  ├─► Explore Avatar
  │   ├─► Rotate to view
  │   ├─► See proportions
  │   └─► Matches body shape
  │
  ├─► Browse Clothing
  │   ├─► View available items
  │   ├─► See colors
  │   └─► Check prices
  │
  ├─► Select Item & Color
  │   ├─► Choose specific product
  │   └─► Pick color variant
  │
  ├─► Adjust Size
  │   ├─► Try recommended size
  │   ├─► Try alternatives
  │   └─► See preview
  │
  ├─► Make Decision
  │   ├─► "This fits well!"
  │   └─► Add to Cart
  │
END
```

## 🎨 Color Scheme

```
┌─────────────────────────────────────────────────────────────┐
│                    COLOR PALETTE                            │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Primary:      🟦 #667eea  (Purple-Blue)                    │
│  Secondary:    🟫 #764ba2  (Dark Purple)                    │
│  Success:      🟩 #48bb78  (Green)                          │
│  Warning:      🟨 #f6ad55  (Orange)                         │
│  Error:        🟥 #fc8181  (Red)                            │
│  Background:   ⬜ #f5f5f5  (Light Gray)                     │
│  Text:         ⬛ #333333  (Dark Gray)                      │
│  Border:       ⬜ #e0e0e0  (Medium Gray)                    │
│                                                              │
│  Gradient: Primary → Secondary (top-left to bottom-right)   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## 📱 Responsive Breakpoints

```
┌─────────────────────────────────────────────────────────────┐
│                   DEVICE SIZES                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Mobile       │ < 768px   │ Full-width stack               │
│  Tablet       │ 768-1023  │ 2-column with gap               │
│  Desktop      │ 1024+     │ Side-by-side layout             │
│  Large Screen │ 1400+     │ Max-width container             │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## 🔌 API Contract

```
REQUEST ANATOMY:
╔════════════════════════════════════════════════════╗
║  POST /api/sizing/recommend HTTP/1.1               ║
║  Host: localhost:5000                              ║
║  Content-Type: application/json                    ║
║  Content-Length: 68                                ║
║                                                    ║
║  {                                                 ║
║    "clothingType": "kurta",                        ║
║    "shoulder": 38,                                 ║
║    "height": 170                                   ║
║  }                                                 ║
╚════════════════════════════════════════════════════╝

RESPONSE ANATOMY:
╔════════════════════════════════════════════════════╗
║  HTTP/1.1 200 OK                                   ║
║  Content-Type: application/json                    ║
║  Content-Length: 185                               ║
║                                                    ║
║  {                                                 ║
║    "clothingType": "kurta",                        ║
║    "measurements": {                               ║
║      "shoulder": 38,                               ║
║      "height": 170                                 ║
║    },                                              ║
║    "recommendedSize": "M",                         ║
║    "alternativeSizes": ["S", "L"],                 ║
║    "confidence": "high",                           ║
║    "matchedSizes": [                               ║
║      { "size": "M", "match": "perfect" }           ║
║    ]                                               ║
║  }                                                 ║
╚════════════════════════════════════════════════════╝
```

---

**This visual guide shows the complete flow from user input to 3D visualization!** 🎨
