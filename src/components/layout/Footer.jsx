import React from "react";
import "./Footer.css";
export default function Footer() {
  return (
    <>
      <footer className="footer" style={{ padding: "5% 0% 0% 0%" }}>
        <div className="footer-section" style={{ backgroundColor: "" }}>
          <div className="logo">
            <img src="public/image/logo.png" alt="FoodMart Logo" />
          </div>
        </div>
        <div className="footer-section">
          <h4 style={{ fontSize: "20px", fontWeight: "bold" }}>
            Thông tin liên hệ
          </h4>
          <ul>
            <li>
              Địa chỉ: <br />
              167/124 Trần Nhật Thảo - Thủ Đức - Tp Hồ Chí Minh
            </li>
            <li>Điện thoại: 0987 ** ** **</li>
            <li>Email: nhat21**@gmail.com</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4 style={{ fontSize: "20px", fontWeight: "bold" }}>
            Hỗ trợ khách hàng
          </h4>
          <ul>
            <li>Hướng dẫn mua hàng</li>
            <li>Chính sách bảo hành</li>
            <li>Chính sách đổi trả</li>
            <li>Câu hỏi thường gặp (FAQ)</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4 style={{ fontSize: "20px", fontWeight: "bold" }}>
            Kết nối với chúng tôi
          </h4>
          <ul>
            <li>Facebook</li>
            <li>Zalo</li>
            <li>YouTube</li>
            <li>Instagram</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4 style={{ fontSize: "20px", fontWeight: "bold" }}>
            Liên hệ với chúng tôi
          </h4>
          <p>Đăng ký để nhận các thông tin mới nhất</p>
          <div className="subscribe-form">
            <input
              type="email"
              placeholder="Email Address"
              className="email-input"
            />
            <button className="subscribe-btn">Đăng ký</button>
          </div>
        </div>
      </footer>
    </>
  );
}
