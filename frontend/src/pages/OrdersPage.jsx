import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/api';
import toast from 'react-hot-toast';

const STATUS_LABELS = {
  PENDING: { label: 'Chờ xác nhận', color: '#f59e0b' },
  CONFIRMED: { label: 'Đã xác nhận', color: '#3b82f6' },
  PAID: { label: '✅ Đã thanh toán', color: '#10b981' },
  CANCELLED: { label: 'Đã hủy', color: '#ef4444' },
};

export default function OrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewAll, setViewAll] = useState(user?.role === 'ADMIN');

  useEffect(() => { loadOrders(); }, [viewAll]);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const res = viewAll
        ? await orderService.getAll()
        : await orderService.getByUser(user.userId);
      setOrders([...res.data].reverse());
    } catch (err) {
      toast.error('Không thể tải đơn hàng: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading-spinner"><div className="spinner"></div><p>Đang tải...</p></div>;

  return (
    <div className="page-content">
      <div className="page-header">
        <h2>📋 Đơn hàng của tôi</h2>
        {user?.role === 'ADMIN' && (
          <div className="view-toggle">
            <button className={`toggle-btn ${!viewAll ? 'active' : ''}`} onClick={() => setViewAll(false)}>Của tôi</button>
            <button className={`toggle-btn ${viewAll ? 'active' : ''}`} onClick={() => setViewAll(true)}>Tất cả</button>
          </div>
        )}
      </div>

      {orders.length === 0 ? (
        <div className="empty-state"><p>📦 Chưa có đơn hàng nào</p></div>
      ) : (
        <div className="orders-list">
          {orders.map(order => {
            const statusInfo = STATUS_LABELS[order.status] || { label: order.status, color: '#6b7280' };
            return (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div>
                    <h3>Đơn #<strong>{order.id}</strong></h3>
                    <p className="order-user">👤 {order.username}</p>
                    <p className="order-date">🕐 {order.createdAt ? new Date(order.createdAt).toLocaleString('vi-VN') : '—'}</p>
                  </div>
                  <div className="order-status-badge" style={{ backgroundColor: statusInfo.color + '22', color: statusInfo.color, borderColor: statusInfo.color }}>
                    {statusInfo.label}
                  </div>
                </div>
                <div className="order-items-list">
                  {order.items?.map(item => (
                    <div key={item.id} className="order-item-row">
                      <span>{item.foodName}</span>
                      <span>x{item.quantity}</span>
                      <span>{item.subtotal?.toLocaleString('vi-VN')}đ</span>
                    </div>
                  ))}
                </div>
                <div className="order-footer">
                  {order.note && <p className="order-note">📝 {order.note}</p>}
                  <p className="order-total">💰 Tổng: <strong>{order.totalAmount?.toLocaleString('vi-VN')}đ</strong></p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
