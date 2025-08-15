import React from "react";
import { useGetAll } from "../hooks/useGetAll";
import ProductCard from "./ProductCard";
import "./ProductList.css";

export default function ProductList({ searchTerm = "", filters = {} }) {
  const { products, loading, error } = useGetAll();

  const filteredProducts = React.useMemo(() => {
    if (!products) return [];

    return products
      .filter((product) => {
        const matchesSearch =
          product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description?.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesCategory =
          !filters.category || product.category === filters.category;

        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        switch (filters.sortBy) {
          case "price-low":
            return (a.price || 0) - (b.price || 0);
          case "price-high":
            return (b.price || 0) - (a.price || 0);
          case "name":
          default:
            return (a.name || "").localeCompare(b.name || "");
        }
      });
  }, [products, searchTerm, filters]);

  if (error) {
    return (
      <div className="product-list-container">
        <div className="error-state">
          <h3>Oops! Something went wrong</h3>
          <p>Failed to load products. Please try again later.</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}
