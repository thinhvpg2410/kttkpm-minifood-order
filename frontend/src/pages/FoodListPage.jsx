import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { foodService } from '../services/api';
import toast from 'react-hot-toast';

const CATEGORIES = ['Tất cả', 'Cơm', 'Phở', 'Bún', 'Bánh mì', 'Gà', 'Mì', 'Hủ tiếu', 'Đồ uống', 'Khai vị'];

export default function FoodListPage() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [search, setSearch] = useState('');
  const { addToCart, cart } = useCart();

  useEffect(() => {
    loadFoods();
  }, []);

  const loadFoods = async () => {
    try {
      setLoading(true);
      const res = await foodService.getAll();
      setFoods(res.data);
    } catch (err) {
      toast.error('Không thể tải danh sách món ăn: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (food) => {
    addToCart(food);
    toast.success(`Đã thêm ${food.name} vào giỏ 🛒`);
  };

  const getCartQty = (foodId) => {
    const item = cart.find(i => i.id === foodId);
    return item ? item.quantity : 0;
  };

  const filtered = foods.filter(f => {
    const matchCategory = activeCategory === 'Tất cả' || f.category === activeCategory;
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  if (loading) return <div className="loading-spinner"><div className="spinner"></div><p>Đang tải...</p></div>;

  return (
    <div className="page-content">
      <div className="page-header">
        <h2>🍽️ Thực đơn hôm nay</h2>
        <p>Chọn món ngon, đặt hàng nhanh!</p>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="🔍 Tìm kiếm món ăn..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="category-tabs">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="food-grid">
        {filtered.map(food => (
          <div key={food.id} className="food-card">
            <div className="food-image">
              <img
                src={food.imageUrl}
                alt={food.name}
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300'; }}
              />
              <span className="food-category-badge">{food.category}</span>
            </div>
            <div className="food-info">
              <h3>{food.name}</h3>
              <p className="food-desc">{food.description}</p>
              <div className="food-footer">
                <span className="food-price">{food.price?.toLocaleString('vi-VN')}đ</span>
                <div className="cart-controls">
                  {getCartQty(food.id) > 0 && (
                    <span className="cart-qty-badge">{getCartQty(food.id)}</span>
                  )}
                  <button
                    className="btn-add-cart"
                    onClick={() => handleAddToCart(food)}
                  >
                    + Thêm
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="empty-state">
            <p>😔 Không tìm thấy món ăn phù hợp</p>
          </div>
        )}
      </div>
    </div>
  );
}
