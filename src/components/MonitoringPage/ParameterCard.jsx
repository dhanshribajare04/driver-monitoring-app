import React from 'react';

const ParameterCard = ({ name, label, icon: Icon, min, max, value, onChange, unit, color }) => {
  const handleChange = (e) => {
    onChange(name, parseInt(e.target.value));
  };

  const getDisplayValue = () => {
    return `${value} ${unit}`;
  };

  return (
    <div className="parameter-card">
      <div className="parameter-header">
        <h3>
          {Icon && <Icon style={{ color }} />}
          {label}
        </h3>
      </div>
      <input 
        type="range" 
        className="parameter-input"
        min={min} 
        max={max} 
        value={value} 
        onChange={handleChange}
        style={{ accentColor: color }}
      />
      <div className="parameter-value" style={{ color }}>
        {getDisplayValue()}
      </div>
    </div>
  );
};

export default ParameterCard;