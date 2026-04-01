import React, { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import './ClothingSelector.css';

function ClothingSelector({ clothingType, onSelect, recommendedSize }) {
  const [clothing, setClothing] = useState([]);
  const [selectedSize, setSelectedSize] = useState(recommendedSize || 'M');
  const [selectedColor, setSelectedColor] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchClothing = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get(`/clothing/type/${clothingType}`);
      setClothing(response.data.items || []);
      if (response.data.items.length > 0) {
        const firstItem = response.data.items[0];
        setSelectedColor(firstItem.colors?.[0] || '#3498db');
      }
    } catch (error) {
      console.error('Error fetching clothing:', error);
    } finally {
      setLoading(false);
    }
  }, [clothingType]);

  useEffect(() => {
    if (clothingType) {
      fetchClothing();
    }
  }, [clothingType, fetchClothing]);

  const calculateDiscount = (originalPrice, currentPrice) => {
    if (!originalPrice || !currentPrice) return 0;
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
  };

  const renderStars = (rating) => {
    const stars = Math.round(rating);
    return '★'.repeat(stars) + '☆'.repeat(5 - stars);
  };

  const handleSelectClothing = (item, color) => {
    setSelectedColor(color);
    onSelect({
      id: item.id,
      name: item.name,
      type: item.type,
      color: color,
      size: selectedSize,
      price: item.price,
      brand: item.brand,
      rating: item.rating,
      reviews: item.reviews,
    });
  };

  if (loading) {
    return <div className="clothing-selector loading">Loading clothing options...</div>;
  }

  return (
    <div className="clothing-selector">
      {clothing.length > 0 ? (
        <>
          <div className="clothing-grid">
            {clothing.map(item => {
              const discount = item.originalPrice ? calculateDiscount(item.originalPrice, item.price) : 0;
              return (
                <div key={item.id} className="clothing-card premium-card">
                  {/* Premium Badge */}
                  {item.reviews && item.reviews > 400 && (
                    <div className="premium-badge">BESTSELLER</div>
                  )}
                  {discount > 0 && (
                    <div className="discount-badge">{discount}% OFF</div>
                  )}

                  <div className="clothing-image">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="placeholder-image" style={{ display: 'none' }}>
                      <span className="item-type">{item.type}</span>
                    </div>
                  </div>

                  <div className="clothing-info">
                    {/* Brand & Rating */}
                    <p className="brand">{item.brand}</p>
                    <h3>{item.name}</h3>
                    
                    {/* Rating Section */}
                    {item.rating && (
                      <div className="rating-section">
                        <span className="stars">{renderStars(item.rating)}</span>
                        <span className="rating-value">{item.rating}</span>
                        <span className="reviews">({item.reviews} reviews)</span>
                      </div>
                    )}

                    {/* Pricing Section */}
                    <div className="pricing-section">
                      <div className="price-row">
                        {item.originalPrice && item.originalPrice > item.price && (
                          <span className="original-price">₹{item.originalPrice}</span>
                        )}
                        <span className="current-price">₹{item.price}</span>
                      </div>
                    </div>

                    {/* Material & Care */}
                    {item.material && (
                      <div className="material-section">
                        <p className="material"><strong>Material:</strong> {item.material}</p>
                      </div>
                    )}

                    {/* Features */}
                    {item.features && item.features.length > 0 && (
                      <div className="features-section">
                        {item.features.map((feature, idx) => (
                          <span key={idx} className="feature-tag">✓ {feature}</span>
                        ))}
                      </div>
                    )}

                    {/* Care Instructions */}
                    {item.care && (
                      <p className="care-instruction"><em>{item.care}</em></p>
                    )}

                    {/* Color Selection */}
                    <div className="colors">
                      <label>Colors:</label>
                      <div className="color-options">
                        {item.colors && item.colors.map(color => (
                          <button
                            key={color}
                            className={`color-btn ${selectedColor === color ? 'selected' : ''}`}
                            style={{ backgroundColor: color }}
                            onClick={() => handleSelectClothing(item, color)}
                            title={color}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Size Selection */}
                    <div className="sizes">
                      <label>Size:</label>
                      <div className="size-options">
                        {item.available_sizes && item.available_sizes.map(size => (
                          <button
                            key={size}
                            className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                            onClick={() => setSelectedSize(size)}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Add to Try-On Button */}
                    <button 
                      className="try-on-btn"
                      onClick={() => handleSelectClothing(item, selectedColor || (item.colors && item.colors[0]))}
                    >
                      Try This Look
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <p className="no-items">No clothing items found for this type.</p>
      )}
    </div>
  );
}

export default ClothingSelector;
