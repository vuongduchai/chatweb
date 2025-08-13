import React, { useState } from "react";
import axios from "axios";
import io from "socket.io-client";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

    const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    let newErrors = {};
    if (!form.username.trim()) newErrors.username = "Tên đăng nhập không được để trống";
    if (!form.password.trim()) newErrors.password = "Mật khẩu không được để trống";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const login = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await axios.post("http://localhost:5001/api/login", form);

      // Lưu thông tin user vào localStorage
      localStorage.setItem("username", form.username);
      localStorage.setItem("token", res.data.token);

      // Chuyển sang trang chat
      navigate("/chat");
    } catch (err) {
      setErrors({ api: err.response?.data?.error || "Lỗi đăng nhập" });
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "360px", borderRadius: "15px" }}>
        <h3 className="text-center mb-4">Đăng nhập</h3>
        {errors.api && <div className="alert alert-danger">{errors.api}</div>}
        <form onSubmit={login}>
          <div className="mb-3">
            <input
              type="text"
              name="username"
              placeholder="Tên đăng nhập"
              className={`form-control ${errors.username ? "is-invalid" : ""}`}
              value={form.username}
              onChange={handleChange}
            />
            {errors.username && <div className="invalid-feedback">{errors.username}</div>}
          </div>
          <div className="mb-3">
            <input
              type="password"
              name="password"
              placeholder="Mật khẩu"
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              value={form.password}
              onChange={handleChange}
            />
            {errors.password && <div className="invalid-feedback">{errors.password}</div>}
          </div>
          <button type="submit" className="btn btn-primary w-100 mb-2">Đăng nhập</button>
          <div className="text-center">
            <a href="/register" className="text-decoration-none">Chưa có tài khoản? Đăng ký</a>
          </div>
        </form>
      </div>
    </div>
  );
}
