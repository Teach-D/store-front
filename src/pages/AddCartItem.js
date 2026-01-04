import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import '../styles/AddCartItem.css';

const AddCartItem = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0) {
      setQuantity(value);
    }
  };

  const handleAddToCart = async () => {
    if (quantity < 1) {
      setError('수량은 1개 이상이어야 합니다.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axiosInstance.post(`/cartItems/${productId}`, {
        quantity: quantity
      });

      if (response.status === 200 || response.status === 201) {
        alert('장바구니에 추가되었습니다!');
        navigate('/cart');
      }
    } catch (error) {
      console.error('장바구니 추가 실패:', error);
      setError(error.response?.data?.message || '장바구니에 추가하는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <div className="add-cart-container">
      <div className="add-cart-box">
        <h2>장바구니 담기</h2>
        
        <div className="quantity-section">
          <label>수량</label>
          <div className="quantity-controls">
            <button 
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={loading}
            >
              -
            </button>
            <input
              type="number"
              value={quantity}
              onChange={handleQuantityChange}
              min="1"
              disabled={loading}
            />
            <button 
              type="button"
              onClick={() => setQuantity(quantity + 1)}
              disabled={loading}
            >
              +
            </button>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="button-group">
          <button 
            onClick={handleAddToCart} 
            className="add-button"
            disabled={loading}
          >
            {loading ? '추가 중...' : '장바구니에 담기'}
          </button>
          <button 
            onClick={handleCancel} 
            className="cancel-button"
            disabled={loading}
          >
            취소
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddCartItem;
