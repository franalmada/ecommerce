import { useState, useEffect } from 'react';
import { formatPrice } from '../../../utils/helpers';

export default function PriceRangeFilter({ minPrice, maxPrice, onPriceChange }) {
  const [min, setMin] = useState(minPrice);
  const [max, setMax] = useState(maxPrice);

  useEffect(() => {
    setMin(minPrice);
    setMax(maxPrice);
  }, [minPrice, maxPrice]);

  const handleMinChange = (e) => {
    const value = parseInt(e.target.value) || 0;
    setMin(value);
    onPriceChange(value, max);
  };

  const handleMaxChange = (e) => {
    const value = parseInt(e.target.value) || 1000000;
    setMax(value);
    onPriceChange(min, value);
  };

  return (
    <div className="price-range-filter">
      <h3>Rango de Precios</h3>
      <div className="price-inputs">
        <div className="price-input">
          <label>Mínimo: {formatPrice(min)}</label>
          <input
            type="range"
            min="0"
            max="1000000"
            step="10000"
            value={min}
            onChange={handleMinChange}
          />
        </div>
        <div className="price-input">
          <label>Máximo: {formatPrice(max)}</label>
          <input
            type="range"
            min="0"
            max="1000000"
            step="10000"
            value={max}
            onChange={handleMaxChange}
          />
        </div>
      </div>
      <div className="price-values">
        <span>{formatPrice(min)} - {formatPrice(max)}</span>
      </div>
    </div>
  );
}