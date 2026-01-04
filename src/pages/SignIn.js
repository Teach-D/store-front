import React, { useState } from 'react';
import axios from 'axios';
import { saveTokens, saveUserInfo } from '../utils/auth';
import '../styles/Auth.css';

const Signin = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:8080/members/login', {
        email: formData.email,
        password: formData.password
      });

      console.log(response.data)

      const { accessToken, refreshToken, memberId, nickname } = response.data;

      // 토큰과 사용자 정보 저장
      saveTokens(accessToken, refreshToken);
      saveUserInfo({ memberId, nickname });

      alert(`${nickname}님, 환영합니다!`);
      // 페이지 새로고침하여 App.js의 useEffect가 사용자 정보를 다시 불러오도록 함
      window.location.href = '/products';
    } catch (error) {
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>로그인</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>이메일</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="example@email.com"
            />
          </div>
          
          <div className="form-group">
            <label>비밀번호</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="비밀번호를 입력하세요"
            />
          </div>
          
          
          <button type="submit" className="auth-button">로그인</button>
        </form>
        
        <p className="auth-link">
          계정이 없으신가요? <a href="/signup">회원가입</a>
        </p>
      </div>
    </div>
  );
}

export default Signin;
