import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/api';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ username: '', password: '', email: '' });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        const res = await authService.login({ username: form.username, password: form.password });
        login(res.data);
        toast.success(`Xin chào, ${res.data.username}! 🎉`);
        navigate('/');
      } else {
        const res = await authService.register(form);
        login(res.data);
        toast.success('Đăng ký thành công! 🎉');
        navigate('/');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Có lỗi xảy ra!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <span className="logo-icon">🍜</span>
          <h1>MiniFood</h1>
          <p>Hệ thống đặt món nội bộ</p>
        </div>

        <div className="auth-tabs">
          <button
            className={`auth-tab ${isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(true)}
          >
            Đăng nhập
          </button>
          <button
            className={`auth-tab ${!isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(false)}
          >
            Đăng ký
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Tên đăng nhập</label>
            <input
              name="username"
              type="text"
              placeholder="Nhập username..."
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>

          {!isLogin && (
            <div className="form-group">
              <label>Email</label>
              <input
                name="email"
                type="email"
                placeholder="Nhập email..."
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>Mật khẩu</label>
            <input
              name="password"
              type="password"
              placeholder="Nhập mật khẩu..."
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? '...' : isLogin ? '🔐 Đăng nhập' : '✨ Đăng ký'}
          </button>
        </form>

        {isLogin && (
          <div className="auth-hint">
            <p>Demo: <strong>admin / admin123</strong> hoặc <strong>alice / alice123</strong></p>
          </div>
        )}
      </div>
    </div>
  );
}
