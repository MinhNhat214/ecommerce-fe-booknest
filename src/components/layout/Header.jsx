import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleUser,
  faCartShopping,
  faSearch,
  faBell,
  faHeart,
} from "@fortawesome/free-solid-svg-icons";
import useLogout from "../../features/auth/hooks/useLogout";
import CartDropdown from "../../features/cart/components/CartDropdown";
import Nav from "./Nav";

export default function Header() {
  const [hoverCart, setHoverCart] = useState(false);
  const [searchFocus, setSearchFocus] = useState(false);
  const logout = useLogout();
  const navigate = useNavigate();

  const handleCartClick = () => {
    navigate("/cart");
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            to="/"
            className="flex items-center space-x-2 text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:from-purple-600 hover:to-blue-600 transition-all duration-300"
          >
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">M</span>
            </div>
            MyStore
          </Link>

          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <div
                className={`flex items-center bg-gray-50 rounded-full transition-all duration-300 ${
                  searchFocus
                    ? "ring-2 ring-blue-500 bg-white shadow-md"
                    : "hover:bg-gray-100"
                }`}
              >
                <select className="bg-transparent border-none outline-none px-4 py-3 text-sm font-medium text-gray-700 cursor-pointer">
                  <option value="">Tất cả</option>
                  <option value="fruits">Trái cây</option>
                  <option value="vegetables">Rau củ</option>
                  <option value="meat">Thịt cá</option>
                  <option value="dairy">Sữa</option>
                </select>
                <div className="w-px h-6 bg-gray-300"></div>
                <input
                  type="text"
                  placeholder="Tìm kiếm sản phẩm..."
                  className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-sm placeholder-gray-500"
                  onFocus={() => setSearchFocus(true)}
                  onBlur={() => setSearchFocus(false)}
                />
                <button className="p-3 text-gray-600 hover:text-blue-600 transition-colors">
                  <FontAwesomeIcon icon={faSearch} />
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <button className="relative p-2 text-gray-600 hover:text-red-500 transition-colors duration-200">
              <FontAwesomeIcon icon={faHeart} size="lg" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
            </button>

            <button className="relative p-2 text-gray-600 hover:text-blue-500 transition-colors duration-200">
              <FontAwesomeIcon icon={faBell} size="lg" />
              <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                2
              </span>
            </button>

            <div
              className="relative"
              onMouseEnter={() => setHoverCart(true)}
              onMouseLeave={() => setHoverCart(false)}
            >
              <button
                onClick={handleCartClick}
                className="relative p-2 text-gray-600 hover:text-green-500 transition-colors duration-200"
              >
                <FontAwesomeIcon icon={faCartShopping} size="lg" />
                <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  5
                </span>
              </button>
              {hoverCart && (
                <div className="absolute right-0 mt-0 z-50 transform transition-all duration-200">
                  <CartDropdown />
                </div>
              )}
            </div>

            <div className="relative group">
              <div className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200 cursor-pointer">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faCircleUser}
                    className="text-white text-sm"
                  />
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-700">Xin chào</p>
                  <p className="text-xs text-gray-500">Tài khoản</p>
                </div>
              </div>

              <div className="absolute right-0 mt-0 w-48 bg-white border border-gray-200 shadow-xl rounded-xl p-2 hidden group-hover:block z-50 transform transition-all duration-200">
                <div className="px-3 py-2 border-b border-gray-100">
                  <p className="text-sm font-medium text-gray-900">
                    Nguyễn Văn A
                  </p>
                  <p className="text-xs text-gray-500">user@example.com</p>
                </div>
                <Link
                  to="/profile"
                  className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors duration-150"
                >
                  <FontAwesomeIcon
                    icon={faCircleUser}
                    className="mr-2 text-xs"
                  />
                  Thông tin tài khoản
                </Link>
                <Link
                  to="/orders"
                  className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors duration-150"
                >
                  <FontAwesomeIcon
                    icon={faCartShopping}
                    className="mr-2 text-xs"
                  />
                  Đơn hàng của tôi
                </Link>
                <Link
                  to="/wishlist"
                  className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors duration-150"
                >
                  <FontAwesomeIcon icon={faHeart} className="mr-2 text-xs" />
                  Yêu thích
                </Link>
                <hr className="my-2" />
                <button
                  onClick={logout}
                  className="flex items-center w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-150"
                >
                  Đăng xuất
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Nav></Nav>
    </header>
  );
}
