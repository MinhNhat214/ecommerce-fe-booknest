import React from "react";
import { useNavigate } from "react-router-dom";

export default function CheckoutPage() {
  const navigate = useNavigate();

  const handleBackHome = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white text-center p-6">
    <div>
      <img
        src="public/image/Super-thankyou-amico.png"
        alt="Thank you"
        className="w-128 h-128 mb-6 animate-bounce"
      />
    </div>
    <div className="w-1/2">

      <h1 className="text-3xl md:text-4xl font-bold mb-2 text-green-700">
        Cảm ơn bạn đã đặt hàng!
      </h1>
      <p className="text-gray-600 mb-6">
        Chúng tôi đã nhận được đơn hàng của bạn và đang tiến hành xử lý.
      </p>
      <button
        onClick={handleBackHome}
        className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
      >
        Quay về trang chủ
      </button>
    </div>
    </div>
  );
}
