// import React, { useState } from "react";
// import { useDispatch } from "react-redux";
// import { setAuth } from "../authSlice";
// import { loginApi } from "../services/authApi";
// import { useNavigate, Navigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import { jwtDecode } from "jwt-decode";
// function LoginPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   //hook của redux
//   const dispatch = useDispatch(); //để gửi action lên store
//   // mục đích để cập nhật state trong redux
//   // Dùng để gọi các reducer bạn đã định nghĩa trong authSlice

//   const navigate = useNavigate(); //lấy hàm navigate từ react router
//   //dùng để điều hướng trang

//   const token = useSelector((state) => state.auth.token); //Dùng để truy cập vào Redux state
//   // lấy token từ authSlice trong initialState
//   //  state là toàn bộ Redux store
//   //    auth là slice bạn đã định nghĩa trong authSlice.js
//   //      token là một giá trị nằm trong initialState, thường là:

//   // kiểm tra token vừa lấy để biết đăng nhập hay chưa
//   if (token) {
//     return <Navigate to="/" replace />;
//   }

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const { user, token } = await loginApi(email, password);
//       //decoded token
//       const decoded = jwtDecode(token);
//       const role = decoded.role;
//       // Lưu vào Redux
//       dispatch(setAuth({ user, token, role }));

//       // Lưu vào localStorage
//       localStorage.setItem("user", JSON.stringify(user));
//       localStorage.setItem("token", token);
//       localStorage.setItem("role", role);

//       // Điều hướng sau login
//       navigate("/");
//     } catch (err) {
//       alert(err);
//     }
//   };

//   return (
//     <form onSubmit={handleLogin}>
//       <h2>Đăng nhập</h2>
//       <input
//         type="email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         placeholder="Email"
//         required
//       />
//       <input
//         type="password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         placeholder="Mật khẩu"
//         required
//       />
//       <button type="submit">Đăng nhập</button>
//     </form>
//   );
// }

// export default LoginPage;

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setAuth } from "../authSlice";
import { loginApi } from "../services/authApi";
import { useNavigate, Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = useSelector((state) => state.auth.token);

  if (token) {
    return <Navigate to="/" replace />;
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { user, token } = await loginApi(email, password);
      const decoded = jwtDecode(token);
      const role = decoded.role;

      dispatch(setAuth({ user, token, role }));
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      navigate("/");
    } catch (err) {
      alert(err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Bên trái: ảnh */}
      <div className="md:w-1/2 w-full h-screen">
        <img
          src="https://i.pinimg.com/1200x/a1/00/ce/a100ce17fcc81ff50a08d3ed21da5b8e.jpg"
          alt="Login"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Bên phải: form */}
      <div className="md:w-1/2 w-full flex items-center justify-center p-8 bg-gray-50">
        <form
          onSubmit={handleLogin}
          className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm"
        >
          <h2 className="text-2xl font-bold text-center mb-6">Đăng nhập</h2>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
            className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mật khẩu"
            required
            className="w-full p-3 mb-6 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-lg font-semibold"
          >
            Đăng nhập
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
