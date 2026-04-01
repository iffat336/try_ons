# Architecture & Deployment Guide

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        End User Browser                         │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │           React Frontend Application                     │  │
│  │  ┌────────────────────────────────────────────────────┐  │  │
│  │  │ Components:                                        │  │  │
│  │  │ - UserInputForm (measurements input)              │  │  │
│  │  │ - SizeRecommendation (display results)            │  │  │
│  │  │ - ClothingSelector (product browsing)             │  │  │
│  │  │ - AvatarViewer (3D visualization)                 │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  │                          │                                │  │
│  │  ┌────────────────────────▼────────────────────────────┐  │  │
│  │  │    Three.js 3D Engine                              │  │  │
│  │  │  - Avatar Geometry Generation                       │  │  │
│  │  │  - Lighting & Materials                             │  │  │
│  │  │  - Animation Loop                                   │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  │                          │                                │  │
│  │  ┌────────────────────────▼────────────────────────────┐  │  │
│  │  │    Axios HTTP Client                               │  │  │
│  │  │  (API requests to backend)                          │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────┬─────────────────────────────────────┘
                             │ HTTP/REST API
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│              Node.js Express Backend Server                      │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              API Routes (3 modules)                      │  │
│  │  ┌────────────────────────────────────────────────────┐  │  │
│  │  │ Routes/Endpoints:                                  │  │  │
│  │  │ ├── /api/sizing/recommend                          │  │  │
│  │  │ ├── /api/sizing/body-shape                         │  │  │
│  │  │ ├── /api/sizing/clothing-types                     │  │  │
│  │  │ ├── /api/clothing/list                             │  │  │
│  │  │ ├── /api/clothing/:id                              │  │  │
│  │  │ ├── /api/avatar/generate                           │  │  │
│  │  │ └── /api/avatar/preview                            │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  │                         │                                 │  │
│  │  ┌──────────────────────▼──────────────────────────────┐ │  │
│  │  │   Controllers (Business Logic)                      │ │  │
│  │  │  - sizingController.js                              │ │  │
│  │  │    • recommendSize()                                │ │  │
│  │  │    • determineBodyShape()                           │ │  │
│  │  │    • getAvailableClothing()                         │ │  │
│  │  └──────────────────────────────────────────────────────┘ │  │
│  │                         │                                 │  │
│  │  ┌──────────────────────▼──────────────────────────────┐ │  │
│  │  │   Configuration & Data                              │ │  │
│  │  │  - sizeChart.js (size definitions)                  │ │  │
│  │  │  - bodyShapeCategories (avatar parameters)          │ │  │
│  │  │  - clothingDatabase (product data)                  │ │  │
│  │  └──────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────┬─────────────────────────────────────┘
                             │
                ┌────────────┴────────────┐
                ▼                         ▼
        [Optional: MongoDB]     [Optional: File Storage]
        (User data, history)    (3D models, images)
```

## 📊 Data Flow

### 1. Size Recommendation Flow
```
User Input
  ↓
Frontend: Collect measurements (shoulder, height, clothing type)
  ↓
API Request → POST /api/sizing/recommend
  ↓
Backend: sizingController.recommendSize()
  ↓
Size Chart Lookup
  ↓
Match size to measurement ranges
  ↓
Return: {recommendedSize, alternatives, confidence}
  ↓
Frontend: Display SizeRecommendation component
```

### 2. Avatar Generation Flow
```
User Measurements
  ↓
Frontend: Call POST /api/sizing/body-shape
  ↓
Backend: determineBodyShape()
  ↓
Categorize: slim | athletic | curvy | plus
  ↓
Return: {bodyShape, parameters}
  ↓
Frontend: Pass to AvatarBuilder.createAvatarGeometry()
  ↓
Three.js: Generate head, torso, arms, legs
  ↓
Apply scaling & proportions
  ↓
Render in WebGL canvas
```

### 3. Clothing Selection Flow
```
User Selects Clothing
  ↓
Frontend: Call GET /api/clothing/type/{clothingType}
  ↓
Backend: Return clothing items
  ↓
Frontend: Display in ClothingSelector component
  ↓
User picks color & size
  ↓
Update AvatarViewer with selected clothing
  ↓
Three.js: Add clothing mesh to avatar
```

## 🔧 System Components

### Frontend Architecture
```
App.js (State Management)
├── UserInputForm
│   └── Collects: shoulder, height, clothingType, gender
├── SizeRecommendation
│   └── Displays: recommended size, alternatives
├── ClothingSelector
│   ├── Fetches clothing by type
│   └── Manages: color, size selection
└── AvatarViewer
    ├── Three.js Scene Setup
    ├── AvatarBuilder (geometry creation)
    └── Lighting & Animation Loop
```

### Backend Architecture
```
Express Server (index.js)
├── CORS Middleware
├── JSON Parser
├── Routes
│   ├── sizing.js
│   │   ├── POST /recommend
│   │   ├── POST /body-shape
│   │   └── GET /clothing-types
│   ├── clothing.js
│   │   ├── GET /list
│   │   ├── GET /:id
│   │   └── GET /type/:type
│   └── avatar.js
│       ├── POST /generate
│       └── POST /preview
└── Controllers
    └── sizingController.js
```

## 📦 Installation & Deployment

### Local Development

#### Prerequisites
```bash
Node.js v14.0.0 or higher
npm 6.0.0 or higher
```

#### Backend Installation
```bash
cd backend
npm install

# Development (with hot reload)
npm run dev

# Production
npm start
```

#### Frontend Installation
```bash
cd frontend
npm install

# Development
npm start

# Production Build
npm run build
```

### Production Deployment

#### Option 1: Deploy to Vercel (Frontend) + Heroku (Backend)

**Frontend (Vercel):**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel
```

**Backend (Heroku):**
```bash
# Install Heroku CLI
npm install -g heroku

# Create Heroku app
heroku create your-app-name

# Deploy
cd backend
git push heroku main
```

#### Option 2: Docker Containerization

**Backend Dockerfile:**
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

**Frontend Dockerfile:**
```dockerfile
FROM node:16-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**docker-compose.yml:**
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=mongodb://mongo:27017/tryon_db
    depends_on:
      - mongo

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend

  mongo:
    image: mongo:5.0
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

#### Option 3: AWS Deployment

**Backend (AWS EC2 + PM2):**
```bash
# SSH into EC2 instance
ssh -i your-key.pem ec2-user@your-instance.com

# Install Node.js
curl -sL https://rpm.nodesource.com/setup_16.x | sudo bash -
sudo yum install -y nodejs

# Clone repo and start
git clone your-repo
cd backend
npm install --production
npm install -g pm2
pm2 start npm --name "tryon" -- start
```

**Frontend (AWS S3 + CloudFront):**
```bash
cd frontend
npm run build
aws s3 sync build/ s3://your-bucket-name
# Create CloudFront distribution pointing to S3
```

## 🔐 Security Considerations

### Frontend Security
- Validate user input before sending to API
- Use HTTPS in production
- Implement CORS properly
- Keep dependencies updated

### Backend Security
- Validate all API inputs
- Rate limiting on endpoints
- Use environment variables for secrets
- Implement authentication/authorization
- Input sanitization

### Data Protection
- Encrypt sensitive data
- Use secure cookies
- Implement HTTPS/TLS
- Regular security audits

## 📈 Scaling Strategy

### Phase 1: MVP (Current)
- Mock data in memory
- Single server instance
- Direct API calls

### Phase 2: Growth
- Add MongoDB for persistence
- Implement caching (Redis)
- Add database indexing
- Use CDN for static assets

### Phase 3: Scale
- Microservices architecture
- Load balancing
- Database replication
- Message queue (RabbitMQ)
- Dedicated 3D model server

## 🚨 Monitoring & Logging

### Frontend Monitoring
```javascript
// Google Analytics
import { pageview } from 'analytics';
pageview('try-on-feature');

// Error tracking (Sentry)
import * as Sentry from "@sentry/react";
Sentry.init({ dsn: "YOUR_DSN" });
```

### Backend Logging
```javascript
const winston = require('winston');
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

## 📊 Performance Metrics

### Target KPIs
- Frontend load time: < 3 seconds
- Avatar render time: < 500ms
- API response time: < 200ms
- 3D FPS: 60 fps

### Optimization Tips
1. **Lazy Loading**: Load clothing images on demand
2. **Code Splitting**: Split React bundles
3. **Image Optimization**: Use WebP format
4. **API Caching**: Cache frequent requests
5. **Three.js Optimization**: Reduce polygon count

## 🔄 CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy

on: [push, pull_request]

jobs:
  test-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Install Backend
        run: cd backend && npm install
      
      - name: Install Frontend
        run: cd frontend && npm install
      
      - name: Build Frontend
        run: cd frontend && npm run build
      
      - name: Deploy
        run: |
          # Your deployment script
```

## 📞 Support & Maintenance

- Monitor API response times
- Track error rates
- Regular dependency updates
- Security patches
- Performance optimization
- User feedback loop
