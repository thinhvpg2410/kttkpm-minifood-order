import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderService, paymentService } from '../services/api';
import toast from 'react-hot-toast';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, totalAmount } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState('cart'); // cart | confirm | done
  const [createdOrder, setCreatedOrder] = useState(null);
  const [paymentResult, setPaymentResult] = useState(null);

  const handleOrder = async () => {
    if (cart.length === 0) {
      toast.error('Giỏ hàng trống!');
      return;
    }
    setLoading(true);
    try {
      // Step 1: Create order
      const orderRes = await orderService.create({
        userId: user.userId,
        username: user.username,
        note,
        items: cart.map(item => ({ foodId: item.id, quantity: item.quantity })),
      });
      const order = orderRes.data;
      setCreatedOrder(order);

      toast.success(`Đơn hàng #${order.id} đã được tạo!`);

      // Step 2: Process payment
      const payRes = await paymentService.process({
        orderId: order.id,
        userId: user.userId,
        username: user.username,
        method: paymentMethod,
        amount: totalAmount,
      });
      setPaymentResult(payRes.data);

      if (payRes.data.status === 'SUCCESS') {
        toast.success(`🎉 Thanh toán thành công! Mã GD: ${payRes.data.transactionRef}`);
        clearCart();
        setStep('done');
      } else {
        toast.error('Thanh toán thất bại! Vui lòng thử lại.');
        setStep('done');
      }
    } catch (err) {
      toast.error('Lỗi: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  if (step === 'done') {
    return (
      <div className="page-content">
        <div className="order-success-card">
          <div className={`order-status-icon ${paymentResult?.status === 'SUCCESS' ? 'success' : 'failed'}`}>
            {paymentResult?.status === 'SUCCESS' ? '✅' : '❌'}
          </div>
          <h2>{paymentResult?.status === 'SUCCESS' ? 'Đặt hàng thành công!' : 'Thanh toán thất bại'}</h2>
          {createdOrder && (
            <div className="order-summary-card">
              <p>📦 Đơn hàng <strong>#{createdOrder.id}</strong></p>
              <p>💰 Tổng tiền: <strong>{createdOrder.totalAmount?.toLocaleString('vi-VN')}đ</strong></p>
              <p>💳 Phương thức: <strong>{paymentMethod}</strong></p>
              {paymentResult?.transactionRef && (
                <p>🧾 Mã GD: <strong>{paymentResult.transactionRef}</strong></p>
              )}
              <div className="notification-box">
                <p>🔔 <strong>Thông báo hệ thống:</strong></p>
                <p>User <em>{user.username}</em> đã đặt đơn <em>#{createdOrder.id}</em> thành công!</p>
              </div>
            </div>
          )}
          <div className="success-actions">
            <button className="btn-primary" onClick={() => navigate('/')}>
              🏠 Về trang chủ
            </button>
            <button className="btn-secondary" onClick={() => navigate('/orders')}>
              📋 Xem đơn hàng
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="page-content">
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Giỏ hàng trống</h2>
          <p>Hãy thêm món ăn vào giỏ để đặt hàng!</p>
          <button className="btn-primary" onClick={() => navigate('/')}>
            Xem thực đơn
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h2>🛒 Giỏ hàng của bạn</h2>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <img
                src={item.imageUrl}
                alt={item.name}
                className="cart-item-img"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=60'; }}
              />
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <p className="cart-item-price">{item.price?.toLocaleString('vi-VN')}đ / phần</p>
              </div>
              <div className="cart-item-controls">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>
              <div className="cart-item-subtotal">
                {(item.price * item.quantity).toLocaleString('vi-VN')}đ
              </div>
              <button className="btn-remove" onClick={() => removeFromCart(item.id)}>✕</button>
            </div>
          ))}
        </div>

        <div className="cart-sidebar">
          <div className="cart-summary">
            <h3>📋 Tóm tắt đơn hàng</h3>
            {cart.map(item => (
              <div key={item.id} className="summary-item">
                <span>{item.name} x{item.quantity}</span>
                <span>{(item.price * item.quantity).toLocaleString('vi-VN')}đ</span>
              </div>
            ))}
            <div className="summary-total">
              <strong>Tổng cộng</strong>
              <strong className="total-price">{totalAmount.toLocaleString('vi-VN')}đ</strong>
            </div>
          </div>

          <div className="payment-section">
            <h3>💳 Phương thức thanh toán</h3>
            <div className="payment-methods">
              <label className={`payment-option ${paymentMethod === 'COD' ? 'active' : ''}`}>
                <input
                  type="radio"
                  value="COD"
                  checked={paymentMethod === 'COD'}
                  onChange={() => setPaymentMethod('COD')}
                />
                <span>💵 Tiền mặt (COD)</span>
              </label>
              <label className={`payment-option ${paymentMethod === 'BANKING' ? 'active' : ''}`}>
                <input
                  type="radio"
                  value="BANKING"
                  checked={paymentMethod === 'BANKING'}
                  onChange={() => setPaymentMethod('BANKING')}
                />
                <span>🏦 Chuyển khoản (Banking)</span>
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>📝 Ghi chú</label>
            <textarea
              placeholder="Ghi chú cho đơn hàng..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
            />
          </div>

          <button
            className="btn-primary btn-order"
            onClick={handleOrder}
            disabled={loading}
          >
            {loading ? '⏳ Đang xử lý...' : `🚀 Đặt hàng - ${totalAmount.toLocaleString('vi-VN')}đ`}
          </button>
        </div>
      </div>
    </div>
  );
}
