import React, { useState } from 'react';
import './App.css';
import UserInputForm from './components/UserInputForm';
import AvatarViewer from './components/AvatarViewer';
import ClothingSelector from './components/ClothingSelector';
import SizeRecommendation from './components/SizeRecommendation';
import api from './services/api';

function App() {
  const [userMeasurements, setUserMeasurements] = useState(null);
  const [selectedClothing, setSelectedClothing] = useState(null);
  const [recommendedSize, setRecommendedSize] = useState(null);
  const [bodyShape, setBodyShape] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleMeasurementsSubmit = async (measurements) => {
    setLoading(true);
    try {
      const { shoulder, height, gender } = measurements;

      // Get size recommendation
      if (measurements.clothingType) {
        const sizeRecommendation = await api.post('/sizing/recommend', {
          clothingType: measurements.clothingType,
          shoulder,
          height,
        });
        setRecommendedSize(sizeRecommendation.data);
      }

      // Get body shape
      const bodyShapeData = await api.post('/sizing/body-shape', {
        shoulder,
        height,
      });
      setBodyShape(bodyShapeData.data);

      setUserMeasurements({
        ...measurements,
        shoulder,
        height,
        gender: gender || 'female',
      });
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      alert('Error getting recommendations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClothingSelect = (clothing) => {
    setSelectedClothing(clothing);
  };

  return (
    <div className="App">
      {/* Header Navigation */}
      <header className="app-header">
        <div className="header-nav">
          <div>
            <div className="header-logo">👗 TryOn.io</div>
            <div className="header-tagline">AI-Powered Virtual Fitting Room</div>
          </div>
          <div className="header-info">
            <div>Premium Collection of 200+ Items</div>
            <div>Perfect Size Guarantee</div>
            <div>Free Returns</div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="hero">
          <h1>Experience Fashion Your Way</h1>
          <p>See how clothes look on your unique body shape before you buy</p>
          <p className="hero-subtitle">Input your measurements to get started →</p>
        </div>
      </header>

      <div className="app-container">
        <div className="left-panel">
          <section className="section">
            <h2>📏 Your Measurements</h2>
            <UserInputForm
              onSubmit={handleMeasurementsSubmit}
              loading={loading}
            />
          </section>

          {userMeasurements && (
            <>
              <section className="section">
                <h2>✅ Size Recommendation</h2>
                <SizeRecommendation recommendation={recommendedSize} />
              </section>

              <section className="section">
                <h2>👕 Select Clothing</h2>
                <ClothingSelector
                  clothingType={userMeasurements.clothingType}
                  onSelect={handleClothingSelect}
                  recommendedSize={recommendedSize?.recommendedSize}
                />
              </section>
            </>
          )}
        </div>

        <div className="right-panel">
          <section className="section">
            <h2>🎭 3D Avatar Preview</h2>
            {userMeasurements && bodyShape ? (
              <AvatarViewer
                measurements={userMeasurements}
                bodyShape={bodyShape}
                selectedClothing={selectedClothing}
              />
            ) : (
              <div className="placeholder">
                <p style={{ fontSize: '1.1rem', color: '#999', padding: '3rem 2rem', textAlign: 'center' }}>
                  👈 Enter your measurements on the left to see your 3D avatar
                </p>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Footer */}
      <footer className="app-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About TryOn.io</h4>
            <p>Revolutionary virtual try-on technology powered by AI and 3D body scanning to help you find the perfect fit every time.</p>
          </div>
          <div className="footer-section">
            <h4>Features</h4>
            <p>✓ AI-Powered Size Recommendations<br/>✓ 3D Body Visualization<br/>✓ Premium Clothing Collection<br/>✓ Free Returns</p>
          </div>
          <div className="footer-section">
            <h4>Support</h4>
            <p>📧 support@tryon.io<br/>📞 1-800-TRY-ON-01<br/>💬 Live Chat (9 AM - 10 PM IST)<br/>Satisfaction Guaranteed 100%</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 TryOn.io - Virtual Fashion Platform. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
