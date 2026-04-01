# Virtual Try-On Feature

A comprehensive virtual try-on system for multi-brand e-commerce platforms. Users can input their measurements, receive AI-powered size recommendations, and visualize how different clothing items look on a personalized 3D avatar.

## 📋 Project Overview

The system consists of three main components:

1. **Backend (Node.js/Express)** - AI sizing logic and clothing database
2. **Frontend (React)** - User interface and 3D visualization
3. **3D Engine (Three.js)** - Parametric avatar rendering

## 🏗️ Project Structure

```
Try_on/
├── backend/                    # Node.js/Express server
│   ├── src/
│   │   ├── index.js           # Server entry point
│   │   ├── routes/            # API routes
│   │   │   ├── sizing.js      # Size recommendation APIs
│   │   │   ├── clothing.js    # Clothing inventory APIs
│   │   │   └── avatar.js      # Avatar generation APIs
│   │   ├── controllers/       # Business logic
│   │   │   └── sizingController.js
│   │   ├── config/            # Configuration files
│   │   │   └── sizeChart.js   # Size charts and body shapes
│   │   └── utils/             # Utility functions
│   ├── .env                   # Environment variables
│   └── package.json
│
├── frontend/                  # React application
│   ├── src/
│   │   ├── App.js            # Main app component
│   │   ├── App.css           # Global styles
│   │   ├── components/       # React components
│   │   │   ├── UserInputForm.js
│   │   │   ├── AvatarViewer.js
│   │   │   ├── ClothingSelector.js
│   │   │   └── SizeRecommendation.js
│   │   ├── services/         # API services
│   │   │   └── api.js        # Axios instance
│   │   ├── 3d/               # 3D utilities
│   │   │   └── AvatarBuilder.js
│   │   ├── index.js          # React entry point
│   │   └── index.css         # Global styles
│   ├── public/
│   │   └── index.html        # HTML template
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file (already created with defaults):
   ```
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/tryon_db
   ```

4. Start the server:
   ```bash
   npm run dev
   ```

   The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env.local` file:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. Start the development server:
   ```bash
   npm start
   ```

   The app will open at `http://localhost:3000`

## 📚 API Documentation

### Sizing Endpoints

#### POST `/api/sizing/recommend`
Get size recommendation based on measurements.

**Request:**
```json
{
  "clothingType": "kurta",
  "shoulder": 38,
  "height": 170
}
```

**Response:**
```json
{
  "clothingType": "kurta",
  "measurements": { "shoulder": 38, "height": 170 },
  "recommendedSize": "M",
  "alternativeSizes": ["S", "L"],
  "confidence": "high",
  "matchedSizes": [...]
}
```

#### POST `/api/sizing/body-shape`
Determine body shape category.

**Request:**
```json
{
  "shoulder": 38,
  "height": 170
}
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
  "measurements": { "shoulder": 38, "height": 170 }
}
```

#### GET `/api/sizing/clothing-types`
Get all available clothing types.

**Response:**
```json
[
  {
    "type": "kurta",
    "availableSizes": ["XS", "S", "M", "L", "XL", "XXL"]
  },
  ...
]
```

### Clothing Endpoints

#### GET `/api/clothing/list`
Get all clothing items (optional query: `?type=kurta`).

#### GET `/api/clothing/:id`
Get specific clothing item details.

#### GET `/api/clothing/type/:type`
Get all items of a specific type.

### Avatar Endpoints

#### POST `/api/avatar/generate`
Generate avatar parameters.

**Request:**
```json
{
  "shoulder": 38,
  "height": 170,
  "gender": "female",
  "skinTone": "medium"
}
```

#### POST `/api/avatar/preview`
Generate preview with clothing.

## 🎯 Key Features

### 1. Intelligent Size Recommendation
- Rule-based sizing engine
- Supports multiple clothing types (kurta, shirt, dress, t-shirt, saree)
- Customizable size charts for each clothing type
- Returns primary recommendation + alternatives
- Confidence scoring

### 2. Body Shape Analysis
- Parametric body shapes (slim, athletic, curvy, plus)
- Automatic categorization based on measurements
- Proportional scaling for realistic representation
- Customizable body parameters

### 3. 3D Avatar Visualization
- Procedurally generated avatars using Three.js
- Real-time scaling based on measurements
- Smooth animations and rotations
- Dynamic clothing preview
- High-quality rendering with shadows

### 4. Clothing Management
- Mock clothing database
- Support for multiple colors per item
- Size availability tracking
- Extensible product data structure

## 🔧 Customization Guide

### Adding New Clothing Types

1. **Backend** - Add to `sizeChart.js`:
   ```javascript
   const sizeChart = {
     blazer: {
       XS: { shoulderMin: 32, shoulderMax: 36, heightMin: 150, heightMax: 160 },
       // ... more sizes
     }
   };
   ```

2. **Backend** - Add to `clothing.js` route:
   ```javascript
   const clothingDatabase = {
     blazer_001: {
       type: 'blazer',
       available_sizes: ['XS', 'S', 'M', 'L', 'XL'],
       // ... other properties
     }
   };
   ```

### Modifying Body Shapes

Edit `sizeChart.js` to adjust body shape parameters:
```javascript
const bodyShapeCategories = {
  slim: {
    shoulderRange: [30, 38],
    weightFactor: 0.85,
    chest: 0.9,
    waist: 0.85,
    hips: 0.88,
  },
  // ... more shapes
};
```

### Enhancing 3D Avatar

The avatar is generated in `AvatarBuilder.js`. To improve:
- Import GLB/GLTF models instead of procedural geometry
- Add more detailed body parts
- Implement clothing attachment points
- Add hair and facial features

## 🔌 Integration Points

### Frontend Integration
```javascript
// Import the API service
import api from './services/api';

// Call sizing API
const response = await api.post('/sizing/recommend', {
  clothingType: 'kurta',
  shoulder: 38,
  height: 170
});
```

### Backend Integration
The backend can be integrated with:
- E-commerce platforms (Shopify, WooCommerce, etc.)
- Product management systems
- User authentication services
- Payment gateways
- Analytics systems

## 📊 Data Flow

```
User Input (measurements, clothing type)
         ↓
Sizing Recommendation Engine
         ↓
Body Shape Analysis
         ↓
Avatar Generation + Clothing Preview
         ↓
Display 3D Visualization
```

## 🛠️ Development

### Running Tests
```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

### Building for Production

**Backend:**
```bash
cd backend
npm run build
```

**Frontend:**
```bash
cd frontend
npm run build
```

## 📈 Scalability Considerations

1. **Database** - Currently uses mock data; integrate MongoDB/PostgreSQL
2. **3D Models** - Load actual clothing GLB/GLTF files from CDN
3. **ML Models** - Replace rule-based sizing with trained ML models
4. **Caching** - Implement Redis for frequently accessed data
5. **API Rate Limiting** - Add rate limiting middleware
6. **WebGL Rendering** - Optimize for mobile devices

## 🎨 UI/UX Enhancements

- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] Mobile-responsive avatar viewer
- [ ] User saved preferences
- [ ] Share try-on results
- [ ] AR visualization (if supported)
- [ ] Virtual fitting room sessions

## 🚨 Performance Optimization

- Three.js geometry simplification for mobile
- Image lazy loading
- API response caching
- Code splitting in React
- Minification and compression

## 📝 License

MIT License - Feel free to use this project commercially

## 🤝 Contributing

Contributions are welcome! Please follow standard git workflow:
1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## 📞 Support

For issues and questions, please open an issue in the repository.
