import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import '../styles/AddDelivery.css';

const AddDelivery = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    recipient: '',
    address: '',
    phoneNumber: '',
    request: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // 필수 필드 검증
    if (!formData.recipient.trim()) {
      setError('수령인의 이름을 적어주세요');
      return;
    }

    if (!formData.address.trim()) {
      setError('주소를 적어주세요');
      return;
    }

    setLoading(true);

    try {
      const response = await axiosInstance.post('/deliveries', formData);
      
      if (response.status === 200 || response.status === 201) {
        alert('배송지가 등록되었습니다!');
        navigate('/products');
      } 
    } catch (error) {
      console.error('배송지 등록 실패:', error);
      setError(error.response?.data?.message || '배송지 등록에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate(-1);
  };
  
  return (
    <div className="delivery-container">
      <div className="delivery-box">
        <h2>배송지 등록</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>
              수령인 <span className="required">*</span>
            </label>
            <input
              type="text"
              name="recipient"
              value={formData.recipient}
              onChange={handleChange}
              placeholder="수령인 이름을 입력하세요"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>
              주소 <span className="required">*</span>
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="배송받을 주소를 입력하세요"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>전화번호</label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="010-1234-5678"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>배송 요청사항</label>
            <textarea
              name="request"
              value={formData.request}
              onChange={handleChange}
              placeholder="배송 시 요청사항을 입력하세요 (선택사항)"
              rows="4"
              disabled={loading}
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="button-group">
            <button 
              type="submit" 
              className="submit-button"
              disabled={loading}
            >
              {loading ? '등록 중...' : '배송지 등록'}
            </button>
            <button 
              type="button"
              onClick={handleCancel}
              className="cancel-button"
              disabled={loading}
            >
              취소
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddDelivery;
