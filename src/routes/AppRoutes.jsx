import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import MainLayout from "../components/layout/MainLayout";
import LoginPage from "../features/auth/components/LoginPage";
import RequireAuth from "./RequireAuth";
import CartPage from "../pages/CartPage";
import CheckoutPage from "../pages/CheckoutPage";
import ProductPage from "../pages/ProductPage";
import AdminPage from "../pages/AdminPage";
import ProductDetail from "../pages/ProductDetail";
export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Route công khai, ai cũng truy cập được */}
        <Route path="/login" element={<LoginPage />} />
        {/* Route cần xác thực */}
        <Route
          path="/"
          element={
            // bọc lại bằng kiểm tra đăng nhập
            <RequireAuth>
              <MainLayout>
                <HomePage />
              </MainLayout>
            </RequireAuth>
          }
        />
        <Route
          path="/cart"
          element={
            <RequireAuth>
              <MainLayout>
                <CartPage />
              </MainLayout>
            </RequireAuth>
          }
        />
        <Route
          path="/checkoutpage"
          element={
            <RequireAuth>
              <MainLayout>
                <CheckoutPage />
              </MainLayout>
            </RequireAuth>
          }
        />
        <Route
          path="/products"
          element={
            <RequireAuth>
              <MainLayout>
                <ProductPage />
              </MainLayout>
            </RequireAuth>
          }
        />
        <Route
          path="/admin"
          element={
            <RequireAuth requiredRole="staff">
              <MainLayout>
                <AdminPage />
              </MainLayout>
            </RequireAuth>
          }
        />
        <Route
          path="/product/:productId"
          element={
            <RequireAuth>
              <MainLayout>
                <ProductDetail />
              </MainLayout>
            </RequireAuth>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
