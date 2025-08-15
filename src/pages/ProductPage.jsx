
import React, { useState } from 'react';
import ProductList from '../features/product/components/ProductList';
// import SearchBar from '../features/product/components/SearchBar';
// import FilterSidebar from '../features/product/components/FilterSidebar';
import './ProductPage.css';

export default function ProductPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    priceRange: '',
    sortBy: 'name'
  });
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="product-page">
      {/* Header Section */}
      <div className="product-page-header">
        <div className="container">
          <h1 className="page-title">Our Products</h1>
          <p className="page-subtitle">Discover our amazing collection of products</p>
        </div>
      </div>

        {/* Main Content */}
        <div className="container">
          <div className="content-wrapper">
            {/* Sidebar Filters */}
            <aside style={{backgroundColor: "#bde462"}}>
              <div style={{paddingTop: "30px"}}>
                theo nhóm
              </div>
            </aside>

            {/* Product List */}
            <main className="product-main">
              <ProductList 
                searchTerm={searchTerm}
                filters={filters}
              />
            </main>
          </div>
        </div>
    </div>
  );
}