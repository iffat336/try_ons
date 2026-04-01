import React from 'react';
import './SizeRecommendation.css';

function SizeRecommendation({ recommendation }) {
  if (!recommendation) {
    return (
      <div className="size-recommendation">
        <p>Loading recommendation...</p>
      </div>
    );
  }

  const { recommendedSize, alternativeSizes, confidence, clothingType } = recommendation;

  return (
    <div className="size-recommendation">
      <div className="recommendation-card">
        <div className="main-recommendation">
          <span className="label">Recommended Size</span>
          <div className="size-badge main">{recommendedSize}</div>
          <p className="clothing-type">{clothingType}</p>
          <span className={`confidence ${confidence}`}>
            {confidence === 'high' ? '✓' : '◆'} {confidence} confidence
          </span>
        </div>

        {alternativeSizes && alternativeSizes.length > 0 && (
          <div className="alternatives">
            <span className="label">Try also:</span>
            <div className="alternative-sizes">
              {alternativeSizes.map(size => (
                <div key={size} className="size-badge alternative">
                  {size}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="recommendation-info">
        <p>
          <strong>📏 Perfect Fit:</strong> Our algorithm analyzed your measurements to
          suggest the best size. We recommend trying the suggested size first.
        </p>
        <p>
          <strong>💡 Tip:</strong> Everyone's body is unique. If you prefer a looser or
          tighter fit, you may want to try the alternative sizes as well.
        </p>
      </div>
    </div>
  );
}

export default SizeRecommendation;
