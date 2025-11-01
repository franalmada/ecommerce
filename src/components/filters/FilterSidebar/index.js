import { useState } from 'react';
import PriceRangeFilter from '../PriceRangeFilter';
import TagsFilter from '../TagsFilter';

export default function FilterSidebar({
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceChange,
  selectedTags,
  onTagToggle,
  onClearFilters,
  categories // Ahora las categorías se reciben como prop
}) {
  return (
    <div className="filter-sidebar">
      <div className="filter-header">
        <h2>Filtros</h2>
        <button onClick={onClearFilters} className="clear-filters-btn">
          Limpiar
        </button>
      </div>

      <div className="filter-section">
        <h3>Categorías</h3>
        <select 
          value={selectedCategory} 
          onChange={(e) => onCategoryChange(e.target.value)}
          className="category-select"
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <PriceRangeFilter 
          minPrice={priceRange.min} 
          maxPrice={priceRange.max} 
          onPriceChange={onPriceChange}
        />
      </div>

      <div className="filter-section">
        <TagsFilter 
          selectedTags={selectedTags} 
          onTagToggle={onTagToggle}
        />
      </div>
    </div>
  );
}