import React, { useEffect, useState } from 'react';
import { foodService } from '../services/api';
import toast from 'react-hot-toast';

const EMPTY_FORM = { name: '', description: '', price: '', category: '', imageUrl: '', available: true };

export default function AdminPage() {
  const [foods, setFoods] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => { loadFoods(); }, []);

  const loadFoods = async () => {
    try {
      const res = await foodService.getAll();
      setFoods(res.data);
    } catch (err) {
      toast.error('Lỗi tải danh sách: ' + err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editId) {
        await foodService.update(editId, { ...form, price: parseFloat(form.price) });
        toast.success('Cập nhật món ăn thành công!');
      } else {
        await foodService.create({ ...form, price: parseFloat(form.price) });
        toast.success('Thêm món ăn thành công!');
      }
      setForm(EMPTY_FORM);
      setEditId(null);
      loadFoods();
    } catch (err) {
      toast.error('Lỗi: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (food) => {
    setEditId(food.id);
    setForm({ name: food.name, description: food.description || '', price: food.price, category: food.category || '', imageUrl: food.imageUrl || '', available: food.available });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Xóa món ăn này?')) return;
    try {
      await foodService.delete(id);
      toast.success('Đã xóa món ăn!');
      loadFoods();
    } catch (err) {
      toast.error('Lỗi xóa: ' + err.message);
    }
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h2>⚙️ Quản lý Món Ăn (Admin)</h2>
      </div>
      <div className="admin-layout">
        <div className="admin-form-section">
          <h3>{editId ? '✏️ Sửa món ăn' : '➕ Thêm món mới'}</h3>
          <form onSubmit={handleSubmit} className="admin-form">
            <div className="form-group">
              <label>Tên món *</label>
              <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required placeholder="VD: Phở bò" />
            </div>
            <div className="form-group">
              <label>Mô tả</label>
              <input value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Mô tả ngắn..." />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Giá (đ) *</label>
                <input type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required placeholder="45000" />
              </div>
              <div className="form-group">
                <label>Danh mục</label>
                <input value={form.category} onChange={e => setForm({...form, category: e.target.value})} placeholder="VD: Phở" />
              </div>
            </div>
            <div className="form-group">
              <label>URL ảnh</label>
              <input value={form.imageUrl} onChange={e => setForm({...form, imageUrl: e.target.value})} placeholder="https://..." />
            </div>
            <div className="form-group checkbox-group">
              <label>
                <input type="checkbox" checked={form.available} onChange={e => setForm({...form, available: e.target.checked})} />
                Còn phục vụ
              </label>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? '...' : editId ? '💾 Cập nhật' : '➕ Thêm món'}
              </button>
              {editId && (
                <button type="button" className="btn-secondary" onClick={() => { setEditId(null); setForm(EMPTY_FORM); }}>
                  Hủy
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="admin-list-section">
          <h3>📋 Danh sách món ăn ({foods.length})</h3>
          <div className="admin-food-list">
            {foods.map(food => (
              <div key={food.id} className="admin-food-item">
                <img src={food.imageUrl} alt={food.name} onError={e => { e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=60'; }} />
                <div className="admin-food-info">
                  <strong>{food.name}</strong>
                  <span>{food.category} • {food.price?.toLocaleString('vi-VN')}đ</span>
                  <span className={food.available ? 'badge-available' : 'badge-unavailable'}>
                    {food.available ? '✅ Còn' : '❌ Hết'}
                  </span>
                </div>
                <div className="admin-food-actions">
                  <button className="btn-edit" onClick={() => handleEdit(food)}>✏️</button>
                  <button className="btn-delete" onClick={() => handleDelete(food.id)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
