import React from 'react';
import './ProductFilters.css';

const ProductFilters = ({ filters, onFilterChange, onResetFilters }) => {
  const handleInputChange = (field, value) => {
    onFilterChange({
      ...filters,
      [field]: value
    });
  };

  return (
    <div className="product-filters">
      <div className="filter-group">
        <h3>Фільтри</h3>
        
        <div className="price-filter">
          <label>Ціна від:</label>
          <input
            type="number"
            value={filters.priceMin}
            onChange={(e) => handleInputChange('priceMin', e.target.value)}
            placeholder="0"
            min="0"
          />
          
          <label>до:</label>
          <input
            type="number"
            value={filters.priceMax}
            onChange={(e) => handleInputChange('priceMax', e.target.value)}
            placeholder="100000"
            min="0"
          />
        </div>

        <div className="category-filter">
          <label>Категорія:</label>
          <select
            value={filters.category}
            onChange={(e) => handleInputChange('category', e.target.value)}
          >
            <option value="">Всі категорії</option>
            <option value="Electronics">Електроніка</option>
            <option value="Shoes">Взуття</option>
          </select>
        </div>

        <div className="sort-filter">
          <label>Сортувати за:</label>
          <select
            value={filters.sortBy}
            onChange={(e) => handleInputChange('sortBy', e.target.value)}
          >
            <option value="name">Назвою</option>
            <option value="price">Ціною</option>
          </select>
          
          <select
            value={filters.sortOrder}
            onChange={(e) => handleInputChange('sortOrder', e.target.value)}
          >
            <option value="asc">За зростанням</option>
            <option value="desc">За спаданням</option>
          </select>
        </div>

        <button className="reset-button" onClick={onResetFilters}>
          Скинути фільтри
        </button>
      </div>
    </div>
  );
};

export default ProductFilters;