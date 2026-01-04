import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import '../styles/OrderList.css';

const OrderList = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/orders');

      // 각 주문의 상품 정보를 가져오기
      const ordersWithProducts = await Promise.all(
        response.data.map(async (order) => {
          const productTitles = await Promise.all(
            order.productIds.map(async (productId) => {
              try {
                const productResponse = await axiosInstance.get(`/products/${productId}`);
                return productResponse.data.title;
              } catch (error) {
                console.error(`상품 ${productId} 조회 실패:`, error);
                return '상품 정보 없음';
              }
            })
          );

          return {
            ...order,
            productTitles
          };
        })
      );

      setOrders(ordersWithProducts);
    } catch (error) {
      console.error('주문 목록 조회 실패:', error);
      setError('주문 목록을 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    // 20260103 형식을 2026.01.03으로 변환
    const year = dateString.substring(0, 4);
    const month = dateString.substring(4, 6);
    const day = dateString.substring(6, 8);
    return `${year}.${month}.${day}`;
  };

  if (loading) {
    return (
      <div className="order-list-container">
        <div className="loading">주문 목록을 불러오는 중...</div>
      </div>
    );
  }

  return (
    <div className="order-list-container">
      <div className="order-list-header">
        <h2>주문 내역</h2>
      </div>

      {error && <div className="error-message">{error}</div>}

      {orders.length === 0 ? (
        <div className="empty-orders">
          <p>주문 내역이 없습니다.</p>
          <button onClick={() => navigate('/products')} className="go-shopping-button">
            쇼핑하러 가기
          </button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <span className="order-date">{formatDate(order.date)}</span>
                <span className="order-id">주문번호: {order.id}</span>
              </div>

              <div className="order-products">
                <h4>주문 상품</h4>
                <ul>
                  {order.productTitles.map((title, index) => (
                    <li key={index}>{title}</li>
                  ))}
                </ul>
              </div>

              <div className="order-total">
                <span className="total-label">총 결제금액</span>
                <span className="total-price">{order.totalPrice.toLocaleString()}원</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderList;
