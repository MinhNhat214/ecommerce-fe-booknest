import React from "react";
import ProductList from "../features/product/components/ProductList";
import CategoryList from "../features/category/components/categoryList";
import ContactForm from "../features/Form/components/ContactForm";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function HomePage() {
  return (
    <div className="text-gray-800 space-y-16">
      {/* Hero Section */}
      <section className="grid lg:grid-cols-2 gap-8 h-auto lg:h-[600px]">
        {/* Left: Main Hero */}
        <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3')",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
          </div>
          <div className="relative z-10 p-10 lg:p-12 h-full flex flex-col justify-center">
            <div className="inline-block bg-amber-400 text-amber-900 px-4 py-2 rounded-full text-sm font-semibold mb-4 w-fit">
              📚 Chào mừng đến với BookNest
            </div>
            <h1 className="text-white font-bold text-4xl lg:text-5xl xl:text-6xl leading-tight mb-6">
              Sách hay <br />
              <span className="text-amber-300">mỗi ngày</span>
            </h1>
            <p className="text-gray-200 text-lg lg:text-xl mb-8 max-w-lg leading-relaxed">
              Khám phá kho tàng tri thức với hàng ngàn đầu sách chất lượng. Từ
              văn học đến kỹ năng, từ thiếu nhi đến phát triển bản thân.
            </p>
            <button className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-amber-600 hover:to-orange-600 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 w-fit">
              Khám phá ngay →
            </button>
          </div>
        </div>

        {/* Right: Promotions */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-red-50 to-red-100 border border-red-200 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer">
            <div className="flex items-center justify-between">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    HOT
                  </span>
                  <span className="text-red-600 font-bold text-2xl">
                    GIẢM 20%
                  </span>
                </div>
                <h3 className="text-gray-800 font-bold text-2xl lg:text-3xl">
                  Sách Văn Học
                </h3>
                <p className="text-gray-600 text-lg">
                  Tuyển tập các tác phẩm kinh điển
                </p>
                <Link
                  to="/products"
                  className="inline-flex items-center text-red-600 font-semibold hover:text-red-700 transition-colors group-hover:underline"
                >
                  Xem ngay{" "}
                  <span className="ml-1 transform group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </Link>
              </div>
              <div className="hidden lg:block text-6xl opacity-20">📖</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer">
            <div className="flex items-center justify-between">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    NEW
                  </span>
                  <span className="text-blue-600 font-bold text-2xl">
                    ƯU ĐÃI 15%
                  </span>
                </div>
                <h3 className="text-gray-800 font-bold text-2xl lg:text-3xl">
                  Sách Kỹ Năng
                </h3>
                <p className="text-gray-600 text-lg">
                  Nâng cao năng lực bản thân
                </p>
                <Link
                  to="/products"
                  className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors group-hover:underline"
                >
                  Xem ngay{" "}
                  <span className="ml-1 transform group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </Link>
              </div>
              <div className="hidden lg:block text-6xl opacity-20">🎯</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-100 border border-green-200 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="text-center space-y-2">
              <div className="text-green-600 font-bold text-lg">
                🚚 MIỄN PHÍ VẬN CHUYỂN
              </div>
              <p className="text-gray-600">Cho đơn hàng từ 200.000đ</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
          <div className="text-3xl font-bold text-amber-600 mb-2">10K+</div>
          <div className="text-gray-600">Đầu sách</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
          <div className="text-3xl font-bold text-blue-600 mb-2">50K+</div>
          <div className="text-gray-600">Khách hàng</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
          <div className="text-3xl font-bold text-green-600 mb-2">4.8★</div>
          <div className="text-gray-600">Đánh giá</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
          <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
          <div className="text-gray-600">Hỗ trợ</div>
        </div>
      </section>

      {/* Category Section */}
      <section
        style={{
          backgroundColor: "#FFF1CA",
          padding: "5% 0%",
          borderRadius: "30px",
        }}
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            📚 Danh Mục Sách
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Khám phá thế giới sách đa dạng với các chủ đề phong phú
          </p>
        </div>
        <CategoryList />
      </section>

      {/* Product List */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            ⭐ Sách Nổi Bật
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Những cuốn sách được yêu thích nhất tại BookNest
          </p>
        </div>
        <ProductList />
      </section>

      {/* Festival Section */}
      <section
        className="p-8 lg:p-12 rounded-3xl"
        style={{ backgroundColor: "#FFB823" }}
      >
        <div className="text-center mb-10">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            🎉 Khuyến Mãi Đặc Biệt
          </h2>
          <p className="text-gray-600 text-lg">
            Cơ hội vàng để sở hữu những cuốn sách yêu thích
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="relative overflow-hidden rounded-2xl shadow-xl group">
            <div
              className="h-64 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3')",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold mb-3 w-fit">
                  SIÊU ƯU ĐÃI
                </div>
                <h3 className="text-white font-bold text-2xl mb-2">
                  Sách Thiếu Nhi
                </h3>
                <p className="text-gray-200 text-lg mb-3">
                  Giảm đến 30% các bộ truyện tranh
                </p>
                <button className="bg-white text-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Mua ngay
                </button>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl shadow-xl group">
            <div
              className="h-64 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3')",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-blue-400 text-blue-900 px-3 py-1 rounded-full text-sm font-bold mb-3 w-fit">
                  COMBO HOT
                </div>
                <h3 className="text-white font-bold text-2xl mb-2">
                  Sách Kỹ Năng
                </h3>
                <p className="text-gray-200 text-lg mb-3">
                  Mua 2 tặng 1 - Combo phát triển bản thân
                </p>
                <button className="bg-white text-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Xem combo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section
        className="p-8 lg:p-12 rounded-3xl text-white text-center"
        style={{ backgroundColor: "#708A58" }}
      >
        <h2 className="text-3xl lg:text-4xl font-bold mb-4">
          📬 Đăng Ký Nhận Tin
        </h2>
        <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
          Nhận thông báo về sách mới, ưu đãi đặc biệt và các sự kiện thú vị từ
          BookNest
        </p>
        <div className="max-w-md mx-auto flex gap-3">
          <input
            type="email"
            placeholder="Nhập email của bạn..."
            className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
            style={{ backgroundColor: "white" }}
          />
          <button className="bg-amber-500 hover:bg-amber-600 px-6 py-3 rounded-lg font-semibold transition-colors">
            Đăng ký
          </button>
        </div>
      </section>
    </div>
  );
}
