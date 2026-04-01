import React, { useState } from 'react';
import './UserInputForm.css';

function UserInputForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    shoulder: 38,
    height: 170,
    gender: 'female',
    clothingType: 'kurta',
  });

  const clothingTypes = ['kurta', 'shirt', 'dress', 'tshirt', 'saree'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'clothingType' ? value : parseFloat(value),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="user-input-form">
      <div className="form-group">
        <label htmlFor="shoulder">Shoulder Size (cm)</label>
        <div className="input-with-value">
          <input
            type="range"
            id="shoulder"
            name="shoulder"
            min="30"
            max="56"
            step="0.5"
            value={formData.shoulder}
            onChange={handleChange}
          />
          <span className="value-display">{formData.shoulder.toFixed(1)}</span>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="height">Height (cm)</label>
        <div className="input-with-value">
          <input
            type="range"
            id="height"
            name="height"
            min="150"
            max="210"
            step="1"
            value={formData.height}
            onChange={handleChange}
          />
          <span className="value-display">{formData.height}</span>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="clothingType">Clothing Type</label>
        <select
          id="clothingType"
          name="clothingType"
          value={formData.clothingType}
          onChange={handleChange}
        >
          {clothingTypes.map(type => (
            <option key={type} value={type}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="gender">Gender</label>
        <select
          id="gender"
          name="gender"
          value={formData.gender}
          onChange={handleChange}
        >
          <option value="female">Female</option>
          <option value="male">Male</option>
          <option value="unisex">Unisex</option>
        </select>
      </div>

      <button type="submit" className="submit-btn" disabled={loading}>
        {loading ? 'Getting Recommendation...' : 'Get Recommendation'}
      </button>
    </form>
  );
}

export default UserInputForm;
