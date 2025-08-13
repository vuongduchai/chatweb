import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validate = () => {
    let newErrors = {};

    if (!form.username.trim()) newErrors.username = "Tên đăng nhập không được để trống";
    if (!form.email.trim()) newErrors.email = "Email không được để trống";
    else if (!validateEmail(form.email)) newErrors.email = "Email không hợp lệ";

    if (!form.password.trim()) newErrors.password = "Mật khẩu không được để trống";
    else if (form.password.length < 6) newErrors.password = "Mật khẩu phải có ít nhất 6 ký tự";

    if (!form.confirmPassword.trim()) newErrors.confirmPassword = "Vui lòng xác nhận mật khẩu";
    else if (form.confirmPassword !== form.password) newErrors.confirmPassword = "Mật khẩu xác nhận không khớp";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const register = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await axios.post("http://localhost:5001/api/register", {
        username: form.username,
        email: form.email,
        password: form.password,
      });
      navigate("/login"); // 👈 Chuyển hướng sang trang đăng nhập
    } catch (err) {
      setErrors({ api: err.response?.data?.error || "Lỗi đăng ký" });
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "380px", borderRadius: "15px" }}>
        <h3 className="text-center mb-4">Đăng ký</h3>
        {errors.api && <div className="alert alert-danger">{errors.api}</div>}
        <form onSubmit={register}>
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
              type="email"
              name="email"
              placeholder="Email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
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

          <div className="mb-3">
            <input
              type="password"
              name="confirmPassword"
              placeholder="Xác nhận mật khẩu"
              className={`form-control ${errors.confirmPassword ? "is-invalid" : ""}`}
              value={form.confirmPassword}
              onChange={handleChange}
            />
            {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
          </div>

          <button type="submit" className="btn btn-primary w-100 mb-2">Đăng ký</button>
          <div className="text-center">
            <a href="/login" className="text-decoration-none">Đã có tài khoản? Đăng nhập</a>
          </div>
        </form>
      </div>
    </div>
  );
}
