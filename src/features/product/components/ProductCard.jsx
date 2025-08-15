import React, { useState, useEffect } from "react";
import { useAddProductToCart } from "../../cart/hooks/useAddProductToCart";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { addItem } from "../../cart/cartSlice";
import { Link, useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const userId = useSelector((state) => state.auth.user?.id);
  const navigate = useNavigate();

  const { add, loading } = useAddProductToCart();
  const primaryImage =
    product.images?.find((img) => img.is_primary) || "không thấy hình ảnh";

  const [quantity, setQuantity] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  const increaseQty = () => setQuantity((prev) => prev + 1);
  const decreaseQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = async () => {
    const payload = {
      user_id: userId,
      product_id: product._id,
      quantity: 1,
    };

    try {
      await add(payload);
    } catch (err) {
      console.error("❌ Lỗi khi thêm vào giỏ hàng:", err);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  const redirectToProductDetail = (productId) => {
    navigate(`/product/${productId}`);
  };
  return (
    <div
      className="rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-100"
      style={{ backgroundColor: "#cceeacff" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => redirectToProductDetail(product._id)}
    >
      <div className="relative overflow-hidden bg-gray-50">
        <img
          src={
            primaryImage?.image_url ||
            "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3"
          }
          alt={product.name}
          className="w-full h-64 sm:h-72 object-cover transition-transform duration-500 group-hover:scale-110"
        />

        <div className="absolute top-4 left-4 space-y-2">
          {product.discount && (
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              -{product.discount}%
            </span>
          )}
          {product.isNew && (
            <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              MỚI
            </span>
          )}
        </div>

        <button className="absolute top-4 right-4 bg-white bg-opacity-80 hover:bg-opacity-100 p-2 rounded-full transition-all duration-300 hover:scale-110">
          <svg
            className="w-5 h-5 text-gray-600 hover:text-red-500 transition-colors"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>

      <div className="p-6 space-y-2">
        {product.category && (
          <span className="inline-block bg-amber-100 text-amber-800 text-xs font-medium px-2 py-1 rounded-md">
            {product.category}
          </span>
        )}

        <h3 className="font-bold text-lg text-gray-800 line-clamp-2 hover:text-amber-600 transition-colors cursor-pointer">
          {product.name}
        </h3>

        {/* Author */}
        {/* {product.author && (
         <p className="text-gray-600 text-sm">
           📝 Tác giả: <span className="font-medium">{product.author}</span>
         </p>
       )} */}

        <div className="flex items-center space-x-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
            ))}
          </div>
          <span className="text-gray-500 text-sm">(4.5)</span>
          <span className="text-gray-400 text-sm">• 127 đánh giá</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-amber-600">
                {formatPrice(product.price)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between bg-gray-50 rounded-xl p-4">
          <span className="text-sm font-medium text-gray-700">Số lượng:</span>
          <div className="flex items-center space-x-3 bg-white rounded-lg border border-gray-200">
            <button
              onClick={decreaseQty}
              disabled={quantity <= 1}
              className="p-2 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors rounded-l-lg"
            >
              <svg
                className="w-4 h-4 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 12H4"
                />
              </svg>
            </button>
            <span className="px-4 py-2 font-semibold text-gray-800 min-w-[3rem] text-center">
              {quantity}
            </span>
            <button
              onClick={increaseQty}
              className="p-2 hover:bg-gray-50 transition-colors rounded-r-lg"
            >
              <svg
                className="w-4 h-4 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
            </button>
          </div>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={loading || product.stock === 0}
          className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
        >
          {loading ? (
            <div className="flex items-center justify-center space-x-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              <span>Đang thêm...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13v6a2 2 0 002 2h4a2 2 0 002-2v-6"
                />
              </svg>
              <span>Thêm vào giỏ</span>
            </div>
          )}
        </button>
      </div>
    </div>
  );
}
