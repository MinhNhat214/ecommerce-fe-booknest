import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useGetCartDetail } from "../hooks/useGetCartDetail";
import { useSelector } from "react-redux";

export default function CartDropdown({ open, onClose }) {
  const userId = useSelector((state) => state.auth.user?.id);
  const { get, loading, result, error } = useGetCartDetail();
  useEffect(() => {
    if (userId) {
      get(userId);
    }
  }, [userId]);

  const totalCartPrice =
    result?.items?.reduce(
      (sum, item) => sum + item.quantity * item.product.price,
      0
    ) ?? 0;
  const formattedTotal = totalCartPrice.toFixed(2);

  return (
    <div
      style={{
        position: "absolute",
        right: -20,
        top: "100%",
        background: "#fff",
        border: "1px solid #ddd",
        borderRadius: "6px",
        padding: "10px",
        width: "360px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          marginTop: "10px",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span style={{ color: "#6e6e6eff" }}>
          Tạm tính: <strong style={{ color: "#000" }}>{formattedTotal}</strong>
        </span>
        <Link
          to="/cart"
          style={{
            color: "#007bff",
            textDecorationLine: "underline",
          }}
        >
          Xem tất cả
        </Link>
      </div>

      {loading && <p style={{ fontSize: "14px" }}>Đang tải...</p>}
      {error && (
        <p style={{ color: "red", fontSize: "14px" }}>Lỗi khi tải giỏ hàng</p>
      )}

      {!loading && result?.items?.length > 0 ? (
        <ul
          style={{ listStyle: "none", margin: 0, padding: "10px 0px 0px 0px" }}
        >
          {result.items.map((item) => (
            <li
              key={item._id}
              style={{
                display: "flex",
                gap: "8px",
                padding: "6px 0",
                borderBottom: "1px solid #eee",
              }}
            >
              <img
                src={
                  item.product.primary_image?.image_url ||
                  "https://via.placeholder.com/50"
                }
                alt={item.product.name}
                style={{
                  width: "50px",
                  height: "50px",
                  objectFit: "cover",
                  borderRadius: "4px",
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: "500", fontSize: "14px" }}>
                  {item.product.name}
                </div>
                <div style={{ fontSize: "16px" }}>
                  <div style={{ fontSize: "13px", color: "#666" }}>
                    x {item.quantity}
                  </div>
                  {item.product.price}
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        !loading && <p style={{ fontSize: "14px" }}>Chưa có sản phẩm</p>
      )}
    </div>
  );
}
