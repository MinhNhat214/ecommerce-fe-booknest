import React, { useState, useEffect } from "react";
export default function AddressForm({ onChange }) {
  const [formData, setFormData] = React.useState({
    email: "",
    phone: "",
    shipping_address: "",
    note: "",
    recipient_name: "",
    recipient_phone: "",
  });
  
  useEffect(() => {
    onChange && onChange(formData);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target; // lấy các name và value trong các handleChange
    const updated = { ...formData, [name]: value }; //[name]: cập nhật giá trị với key động
    // console.log("updated: ", updated);
    setFormData(updated);
    onChange && onChange(updated); // gửi data lên component cha
  };

  return (
    <div className="max-w-3xl mx-auto ">
      <h2 className="text-2xl font-semibold mb-6">Thông tin vận chuyển</h2>

      <form className="space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex w-full md:w-2/3">
            <input
              type="text"
              name="recipient_name"
              placeholder="Nhập họ tên của bạn"
              value={formData.recipient_name}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <input
            type="text"
            name="recipient_phone"
            placeholder="Nhập số điện thoại"
            value={formData.recipient_phone}
            onChange={handleChange}
            className="w-full md:w-1/3 border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <input
          type="email"
          name="email"
          placeholder="Nhập email của bạn"
          value={formData.email}
          onChange={handleChange}
          className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          name="shipping_address"
          placeholder="Nhập địa chỉ"
          value={formData.shipping_address}
          onChange={handleChange}
          className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          placeholder="Nhập ghi chú"
          className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          name="note"
          value={formData.note}
          onChange={handleChange}
        />
      </form>
    </div>
  );
}
