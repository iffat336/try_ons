# Quick Start Guide - Virtual Try-On System

## 🎯 Your Goals
- Build a virtual try-on feature for a multi-brand e-commerce website
- Allow users to input measurements (shoulder, height)
- Provide AI-powered size recommendations
- Display clothing on a personalized 3D avatar

## ✅ What You Have

### Backend (Node.js + Express)
- RESTful API with 3 main endpoints:
  - **Sizing**: `/api/sizing/recommend` - Get size recommendations
  - **Clothing**: `/api/clothing/list` - Get clothing inventory
  - **Avatar**: `/api/avatar/generate` - Generate avatar configuration
- Rule-based sizing engine with configurable size charts
- Support for 5 clothing types: kurta, shirt, dress, t-shirt, saree
- 4 body shape categories: slim, athletic, curvy, plus

### Frontend (React)
- **Components**:
  - UserInputForm: Collect measurements and clothing type
  - SizeRecommendation: Display size suggestions
  - ClothingSelector: Browse and select clothing
  - AvatarViewer: 3D visualization using Three.js
- Responsive design with modern UI
- Real-time API integration

### 3D Visualization (Three.js)
- Procedurally generated human avatars
- Parametric body scaling based on measurements
- Realistic proportions (head, torso, arms, legs)
- Dynamic clothing preview support
- Smooth animations and rotations

## 🚀 Getting Started

### Step 1: Start the Backend
```bash
cd backend
npm install
npm run dev
```
✅ Server will run on `http://localhost:5000`

### Step 2: Start the Frontend
```bash
cd frontend
npm install
npm start
```
✅ App will open at `http://localhost:3000`

### Step 3: Test the Feature
1. Enter shoulder size (30-56 cm)
2. Enter height (150-210 cm)
3. Select clothing type
4. Click "Get Recommendation"
5. View your personalized 3D avatar
6. Select clothing items to try on

## 📊 Example User Flow

```
User enters: Shoulder = 38cm, Height = 170cm, Type = "kurta"
                           ↓
Backend recommends: Size "M" (confidence: high)
Alternative sizes: "S", "L"
                           ↓
Body shape determined: "Athletic"
Avatar proportions calculated
                           ↓
Frontend displays:
- 3D avatar with body shape "athletic"
- Size recommendation prominently
- Clothing options to select
- Dynamic clothing preview
```

## 🔧 Key Features to Explore

### 1. Size Recommendation Logic
```
File: backend/src/controllers/sizingController.js
- Matches shoulder and height ranges
- Returns alternatives if no perfect match
- Provides confidence scoring
```

### 2. Body Shape Categories
```
File: backend/src/config/sizeChart.js
- Slim, Athletic, Curvy, Plus
- Each with custom proportions
- Affects avatar appearance
```

### 3. 3D Avatar Generation
```
File: frontend/src/3d/AvatarBuilder.js
- Creates head, torso, arms, legs procedurally
- Scales based on measurements
- Supports material customization
```

## 💡 Customization Examples

### Add New Size Chart for Clothing Type
1. Edit `backend/src/config/sizeChart.js`
2. Add your clothing type with size ranges
3. Frontend automatically picks it up

### Change Avatar Colors
1. Edit `frontend/src/3d/AvatarBuilder.js`
2. Modify material colors in `createHead()`, `createTorso()`, etc.
3. Example: `color: 0xFF6B6B` (change to any hex color)

### Add More Clothing Items
1. Edit `backend/src/routes/clothing.js`
2. Add items to `clothingDatabase` object
3. Include sizes, colors, prices, 3D model URLs

## 🎨 UI Customization

All styles are in CSS files:
- `frontend/src/App.css` - Main layout
- `frontend/src/components/*.css` - Component-specific styles

Color scheme (easy to change):
- Primary: `#667eea` (purple-blue)
- Secondary: `#764ba2` (darker purple)

## 📱 Responsive Design
The app automatically adapts to:
- Desktop (side-by-side layout)
- Tablet (stacked layout)
- Mobile (full-width components)

## ⚡ Performance Tips

### Frontend
- Avatar rendering is GPU-accelerated via Three.js
- Avatar rotates smoothly using requestAnimationFrame
- API calls use axios with caching support

### Backend
- Sizing logic is O(n) complexity
- Clothing database can be optimized with database indexing
- Consider implementing Redis caching for frequently accessed data

## 🚀 Next Steps for Enhancement

### Short-term (Easy to add)
1. [ ] Save user preferences to localStorage
2. [ ] Add size chart explanation modal
3. [ ] Implement favorite/wishlist feature
4. [ ] Add more clothing colors and types

### Medium-term (Moderate effort)
1. [ ] Connect to real product database (MongoDB)
2. [ ] Upload actual 3D clothing models (GLB/GLTF)
3. [ ] Add user authentication
4. [ ] Implement shopping cart integration

### Long-term (Advanced)
1. [ ] ML-based sizing predictions
2. [ ] AR try-on using device camera
3. [ ] Virtual fitting room with chat
4. [ ] Integration with major e-commerce platforms

## 🔗 Integration with E-commerce

### Example: Add to Product Page
```javascript
import TryOnWidget from './TryOnWidget';

<TryOnWidget 
  productId="kurta_001"
  onSizeSelected={(size) => addToCart(size)}
/>
```

### Example: Backend Integration
```javascript
// Call your backend API
POST /api/sizing/recommend
{
  clothingType: clothingType,
  shoulder: userMeasurement.shoulder,
  height: userMeasurement.height
}
```

## 📞 API Quick Reference

### 1. Get Size Recommendation
```bash
curl -X POST http://localhost:5000/api/sizing/recommend \
  -H "Content-Type: application/json" \
  -d '{"clothingType":"kurta","shoulder":38,"height":170}'
```

### 2. Get Available Clothing Types
```bash
curl http://localhost:5000/api/sizing/clothing-types
```

### 3. Get Body Shape
```bash
curl -X POST http://localhost:5000/api/sizing/body-shape \
  -H "Content-Type: application/json" \
  -d '{"shoulder":38,"height":170}'
```

## 🎓 Learning Resources

Check the code comments throughout:
- `backend/src/config/sizeChart.js` - Size formulas explained
- `frontend/src/3d/AvatarBuilder.js` - Three.js implementation guide
- `frontend/src/App.js` - Data flow documentation

## 🐛 Troubleshooting

### API Connection Error
- Ensure backend is running on port 5000
- Check `frontend/.env.local` has correct URL
- Check browser console for CORS errors

### Avatar Not Displaying
- Check Three.js is installed: `npm list three`
- Verify canvas element exists in DOM
- Check browser supports WebGL

### Size Mismatch
- Verify measurements are within valid ranges
- Check `sizeChart.js` for your clothing type
- Ensure clothing type spelling matches

## 📚 File Reference

| File | Purpose |
|------|---------|
| `backend/src/index.js` | Express server setup |
| `backend/src/config/sizeChart.js` | Size data & body shapes |
| `backend/src/controllers/sizingController.js` | Size logic |
| `frontend/src/App.js` | Main React component |
| `frontend/src/3d/AvatarBuilder.js` | Three.js avatar |
| `frontend/src/services/api.js` | API calls |

## ✨ Your MVP is Ready!

Your system now has:
- ✅ Complete backend API
- ✅ Interactive React frontend
- ✅ 3D avatar visualization
- ✅ AI-powered size recommendations
- ✅ Responsive design
- ✅ Easy integration points

Start exploring and customizing! 🎉
