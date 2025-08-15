import React from "react";

export default function PaymentQRCode({ orderId, totalAmount }) {
  const bankCode = "VCB"; // Mã ngân hàng viết hoa (ví dụ: BIDV, VCB, TCB, ACB, ...). Xem danh sách: https://vietqr.net/banks
  const accountNumber = "1016749363"; // Số tài khoản người nhận
  const accountName = "TRAN MINH NHAT"; // Tên chủ tài khoản
  // Nội dung chuyển khoản
  const transferContent = `orderId`;

  // Link ảnh QR từ VietQR.io (VietQR không yêu cầu tài khoản, miễn phí)
  const qrImgUrl = `https://img.vietqr.io/image/${bankCode}-${accountNumber}-compact2.png?amount=${totalAmount}&addInfo=${encodeURIComponent(
    transferContent
  )}`;

  return (
    <div className="max-w-md mx-auto p-4 border rounded shadow bg-white text-center">
      <h4 className="text-xl font-semibold mb-3 text-gray-800">
        Quét mã để thanh toán
      </h4>

      <img
        src={qrImgUrl}
        alt="QR chuyển khoản"
        className="mx-auto mb-3"
        width={256}
        height={256}
      />

      <p className="text-gray-600 mt-4">
        Vui lòng chuyển khoản theo thông tin bên dưới và đợi xác nhận đơn hàng
        từ hệ thống. Thời gian xác nhận có thể mất vài phút.
      </p>
    </div>
  );
}
