import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './ClothingSelector.css';

function ClothingSelector({ clothingType, onSelect, recommendedSize }) {
  const [clothing, setClothing] = useState([]);
  const [selectedSize, setSelectedSize] = useState(recommendedSize || 'M');
  const [selectedColor, setSelectedColor] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (clothingType) {
      fetchClothing();
    }
  }, [clothingType]);

  const fetchClothing = async () => {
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
            {clothing.map(item => (
              <div key={item.id} className="clothing-card">
                <div className="clothing-image">
                  <div className="placeholder-image">
                    <span className="item-type">{item.type}</span>
                  </div>
                </div>
                <div className="clothing-info">
                  <h3>{item.name}</h3>
                  <p className="brand">{item.brand}</p>
                  <p className="price">₹{item.price}</p>

                  <div className="colors">
                    <label>Colors:</label>
                    <div className="color-options">
                      {item.colors.map(color => (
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

                  <div className="sizes">
                    <label>Size:</label>
                    <div className="size-options">
                      {item.available_sizes.map(size => (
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
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p className="no-items">No clothing items found for this type.</p>
      )}
    </div>
  );
}

export default ClothingSelector;
