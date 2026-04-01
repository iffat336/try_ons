import React, { useState, useEffect } from 'react';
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
      <header className="app-header">
        <h1>Virtual Try-On Experience</h1>
        <p>Visualize how different clothes fit your body shape</p>
      </header>

      <div className="app-container">
        <div className="left-panel">
          <section className="section">
            <h2>Your Measurements</h2>
            <UserInputForm
              onSubmit={handleMeasurementsSubmit}
              loading={loading}
            />
          </section>

          {userMeasurements && (
            <>
              <section className="section">
                <h2>Size Recommendation</h2>
                <SizeRecommendation recommendation={recommendedSize} />
              </section>

              <section className="section">
                <h2>Select Clothing</h2>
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
            <h2>3D Avatar Preview</h2>
            {userMeasurements && bodyShape ? (
              <AvatarViewer
                measurements={userMeasurements}
                bodyShape={bodyShape}
                selectedClothing={selectedClothing}
              />
            ) : (
              <div className="placeholder">
                <p>Enter your measurements to see your 3D avatar</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;
