import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">
          <span className="brand-icon">🍜</span>
          <span className="brand-name">MiniFood</span>
        </Link>
      </div>

      {user && (
        <div className="nav-links">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>🏠 Thực đơn</Link>
          <Link to="/cart" className={`nav-link ${isActive('/cart') ? 'active' : ''}`}>
            🛒 Giỏ hàng
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </Link>
          <Link to="/orders" className={`nav-link ${isActive('/orders') ? 'active' : ''}`}>📋 Đơn hàng</Link>
          {user.role === 'ADMIN' && (
            <Link to="/admin" className={`nav-link ${isActive('/admin') ? 'active' : ''}`}>⚙️ Quản lý</Link>
          )}
        </div>
      )}

      <div className="nav-user">
        {user ? (
          <>
            <div className="user-info">
              <span className="user-avatar">{user.username?.charAt(0).toUpperCase()}</span>
              <span className="user-name">{user.username}</span>
              {user.role === 'ADMIN' && <span className="role-badge">Admin</span>}
            </div>
            <button className="btn-logout" onClick={handleLogout}>Đăng xuất</button>
          </>
        ) : (
          <Link to="/login" className="btn-login">Đăng nhập</Link>
        )}
      </div>
    </nav>
  );
}
