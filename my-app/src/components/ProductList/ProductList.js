import React, { useState, useMemo } from 'react';
import ProductCard from '../ProductCard/ProductCard';
import ProductFilters from '../ProductFilters/ProductFilters';
import './ProductList.css';

const initialProducts = [
  { id: 1, name: 'iPhone 14', price: 25000, category: 'Electronics' },
  { id: 2, name: 'Samsung Galaxy S23', price: 22000, category: 'Electronics' },
  { id: 3, name: 'Nike Air Max', price: 3500, category: 'Shoes' },
  { id: 4, name: 'Adidas Ultraboost', price: 4200, category: 'Shoes' },
  { id: 5, name: 'MacBook Pro', price: 45000, category: 'Electronics' },
  { id: 6, name: 'Dell XPS 13', price: 35000, category: 'Electronics' },
  { id: 7, name: 'Nike Jordan', price: 5500, category: 'Shoes' },
  { id: 8, name: 'Sony WH-1000XM4', price: 8500, category: 'Electronics' },
  { id: 9, name: 'Apple Watch', price: 12000, category: 'Electronics' },
  { id: 10, name: 'Puma Running', price: 2800, category: 'Shoes' },
];

const ProductList = () => {
  const [filters, setFilters] = useState({
    priceMin: '',
    priceMax: '',
    category: '',
    sortBy: 'name',
    sortOrder: 'asc'
  });
  const [itemsPerPage, setItemsPerPage] = useState(4);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = initialProducts.filter(product => {
      const matchesPrice = (!filters.priceMin || product.price >= parseInt(filters.priceMin)) &&
                          (!filters.priceMax || product.price <= parseInt(filters.priceMax));
      const matchesCategory = !filters.category || product.category === filters.category;
      
      return matchesPrice && matchesCategory;
    });

    filtered.sort((a, b) => {
      let aValue = a[filters.sortBy];
      let bValue = b[filters.sortBy];
      
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (filters.sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [filters]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedProducts, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredAndSortedProducts.length / itemsPerPage);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setFilters({
      priceMin: '',
      priceMax: '',
      category: '',
      sortBy: 'name',
      sortOrder: 'asc'
    });
    setCurrentPage(1);
  };

  return (
    <div className="product-list">
      <ProductFilters 
        filters={filters}
        onFilterChange={handleFilterChange}
        onResetFilters={resetFilters}
      />
      
      <div className="pagination-controls">
        <label>
          Товарів на сторінці:
          <select 
            value={itemsPerPage} 
            onChange={(e) => {
              setItemsPerPage(parseInt(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option value={2}>2</option>
            <option value={4}>4</option>
            <option value={6}>6</option>
            <option value={8}>8</option>
          </select>
        </label>
      </div>

      <div className="products-grid">
        {paginatedProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Попередня
          </button>
          <span>{currentPage} з {totalPages}</span>
          <button 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Наступна
          </button>
        </div>
      )}

      <div className="results-info">
        Показано {paginatedProducts.length} з {filteredAndSortedProducts.length} товарів
      </div>
    </div>
  );
};

export default ProductList;