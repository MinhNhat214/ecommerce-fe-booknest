import React, { useEffect } from "react";
import { useSelector } from "react-redux";
export default function Order() {
  // const userId = useSelector((state) => state.auth.user?.id);
  // const { create, loading, result, error } = useOrder();

  // const orderSubmit = async (data) => {};
  return (
    <div style={{ display: "flex" }}>
      <div style={{ width: "50%" }}>
        <AddressForm></AddressForm>
        <div className="flex gap-6 items-center">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="payment"
              value="cod"
              className="accent-blue-500"
              defaultChecked
            />
            <span>COD</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="payment"
              value="qr"
              className="accent-blue-500"
            />
            <span>Mã QR</span>
          </label>
        </div>
      </div>
      <div
        style={{
          width: "300px",
          height: "100vh",
          background: "#fff",
          borderLeft: "1px solid #ccc",
          padding: "20px",
        }}
      >
        <h2>Giỏ hàng</h2>

        {loading && <p>Đang tải...</p>}
        {error && <p>Lỗi khi tải giỏ hàng</p>}

        {result && result.items?.length > 0 ? (
          <ul>
            {result.items.map((item) => (
              <li key={item._id} style={{ marginBottom: "10px" }}>
                <img
                  src={item.image}
                  alt={item.product.name}
                  style={{
                    width: "50px",
                    height: "50px",
                    objectFit: "cover",
                    marginBottom: "5px",
                  }}
                />
                <div>
                  <strong>{item.product.name}</strong>
                </div>
                <div>Số lượng: {item.quantity}</div>
                <div>Giá: ${item.product.price}</div>
                <div>Tổng: ${item.quantity * item.product.price}</div>
              </li>
            ))}
          </ul>
        ) : (
          !loading && <p>Chưa có sản phẩm</p>
        )}

        <p>
          <strong>Tổng giỏ hàng: ${formattedTotal}</strong>
        </p>
        <button className="border border-indigo-600">Thanh toán</button>
      </div>
    </div>
  );
}
