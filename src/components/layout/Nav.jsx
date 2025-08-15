import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
export default function Nav() {
  const location = useLocation();
  const role = useSelector((state) => state.auth.role);

  const linkClass = (path) =>
    `px-3 py-2 text-sm font-medium rounded-md transition-all duration-200
     ${
       location.pathname === path
         ? "text-blue-600 font-semibold"
         : "text-gray-700"
     }
     hover:text-blue-600 hover:bg-gray-100`;

  return (
    <nav className="flex gap-2 py-4 px-6 bg-white shadow-sm border-b border-gray-200">
      <Link to="/" className={linkClass("/")}>
        Home
      </Link>
      <Link to="/products" className={linkClass("/products")}>
        Products
      </Link>
      <Link to="/cart" className={linkClass("/cart")}>
        Cart
      </Link>
      <Link to="/login" className={linkClass("/login")}>
        Login
      </Link>
      {role === "staff" && (
        <Link to="/admin" className={linkClass("/admin")}>
          Admin
        </Link>
      )}
    </nav>
  );
}
