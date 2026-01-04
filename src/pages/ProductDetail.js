import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/ProductDetail.css';

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProductDetail();
  }, [productId]);

  const fetchProductDetail = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:8080/products/${productId}`);
      setProduct(response.data);
    } catch (error) {
      console.error('상품 상세 조회 실패:', error);
      setError('상품 정보를 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    navigate(`/cart/add/${productId}`);
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  if (loading) {
    return (
      <div className="product-detail-container">
        <div className="loading">상품 정보를 불러오는 중...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-detail-container">
        <div className="error-message">{error || '상품을 찾을 수 없습니다.'}</div>
        <button onClick={handleGoBack} className="back-button">
          목록으로 돌아가기
        </button>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      <button onClick={handleGoBack} className="back-button-top">
        ← 목록으로
      </button>

      <div className="product-detail-card">
        <div className="product-image-section">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.title}
              className="product-detail-image"
            />
          ) : (
            <div className="product-detail-image-placeholder">📦</div>
          )}
        </div>

        <div className="product-info-section">
          <h1 className="product-title">{product.title}</h1>

          <div className="product-price-box">
            <span className="price-label">가격</span>
            <span className="product-price">{product.price.toLocaleString()}원</span>
          </div>

      

          {product.description && (
            <div className="product-description">
              <h3>상품 설명</h3>
              <p>{product.description}</p>
            </div>
          )}

          <div className="action-buttons">
            <button onClick={handleAddToCart} className="add-to-cart-button">
              장바구니에 담기
            </button>
            <button onClick={handleGoBack} className="back-button">
              목록으로 돌아가기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
