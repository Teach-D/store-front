import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import '../styles/CartItem.css';

const CartItem = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCartItems();
  }, []);

  const fetchCartItems = async () => {
    try {
      const response = await axiosInstance.get('/cartItems/cart');
      console.log('장바구니 응답:', response.data);
      
      // 각 cartItem에 대해 상품 정보를 가져옴
      const cartItemsWithProductInfo = await Promise.all(
        response.data.map(async (cartItem) => {
          try {
            const productResponse = await axiosInstance.get(`/products/${cartItem.productId}`);
            console.log('상품 정보:', productResponse.data);
            
            return {
              ...cartItem,
              productInfo: productResponse.data // quantity, title, price 포함
            };
          } catch (error) {
            console.error(`상품 ${cartItem.productId} 조회 실패:`, error);
            return {
              ...cartItem,
              productInfo: null
            };
          }
        })
      );

      setCartItems(cartItemsWithProductInfo);
      setLoading(false);
    } catch (error) {
      console.error('장바구니 조회 실패:', error);
      setCartItems([]);
      setLoading(false);
    }
  };

  const handleOrderAll = async () => {
    if (cartItems.length === 0) {
      alert('장바구니에 상품이 없습니다.');
      return;
    }

    if (!window.confirm('장바구니의 모든 상품을 주문하시겠습니까?')) {
      return;
    }

    try {
      const response = await axiosInstance.post('/orders');

      if (response.status === 200 || response.status === 201) {
        alert('주문이 완료되었습니다!');
        navigate('/orders');
      }
    } catch (error) {
      console.error('주문 실패:', error);
      alert(error.response?.data?.message || '주문에 실패했습니다.');
    }
  };

  const handleRemoveItem = async (cartItemId) => {
    if (!window.confirm('이 상품을 장바구니에서 삭제하시겠습니까?')) {
      return;
    }

    try {
      await axiosInstance.delete(`/cartItems/${cartItemId}`);
      alert('장바구니에서 삭제되었습니다.');
      fetchCartItems();
    } catch (error) {
      console.error('삭제 실패:', error);
      alert('삭제에 실패했습니다.');
    }
  };

  if (loading) {
    return (
      <div className="cart-container">
        <div className="loading">로딩 중...</div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>장바구니</h2>
        <span className="item-count">총 {cartItems.length}개 상품</span>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>장바구니가 비어있습니다.</p>
          <button onClick={() => navigate('/products')} className="go-shopping-button">
            쇼핑 계속하기
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-info">
                  {item.productInfo ? (
                    <>
                      <div className="item-details">
                        <p className="item-label">상품명</p>
                        <p className="item-value">{item.productInfo.title}</p>
                      </div>
                      <div className="item-details">
                        <p className="item-label">가격</p>
                        <p className="item-value">{item.productInfo.price}원</p>
                      </div>
                      <div className="item-details">
                        <p className="item-label">수량</p>
                        <p className="item-value">{item.quantity}개</p>
                      </div>
                      <div className="item-details">
                        <p className="item-label">합계</p>
                        <p className="item-value">{item.productInfo.price * item.quantity}원</p>
                      </div>
                    </>
                  ) : (
                    <div className="item-details">
                      <p className="item-value">상품 정보를 불러올 수 없습니다</p>
                    </div>
                  )}
                </div>
                <button 
                  className="remove-button"
                  onClick={() => handleRemoveItem(item.cartItemId)}
                >
                  삭제
                </button>
              </div>
            ))}
          </div>

          <div className="cart-actions">
            <button 
              className="order-all-button"
              onClick={handleOrderAll}
            >
              전체 주문하기
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartItem;
