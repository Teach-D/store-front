import './App.css';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import AddCategory from './pages/AddCategory';
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn';
import AddCartItem from './pages/AddCartItem';
import AddProduct from './pages/AddProduct';
import AddDelivery from './pages/AddDelivery';
import OrderList from './pages/OrderList';
import { Link, Route, Routes, BrowserRouter } from 'react-router-dom';
import CartItems from './pages/CartItem';
import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUserInfo = async () => {
      const token = localStorage.getItem('accessToken');
      if (token) {
        try {
          const response = await axios.get('http://localhost:8080/members/info', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          setUser(response.data);
        } catch (error) {
          console.error('사용자 정보를 불러오는데 실패했습니다.', error);
          localStorage.removeItem('accessToken');
        }
      }
      setIsLoading(false);
    };

    fetchUserInfo();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    setUser(null);
    window.location.href = '/products';
  };

  return (
    <BrowserRouter>
      <div className="App">
        {/* Header with Logo and Main Navigation */}
        <header className="header">
          <div className="header-container">
            <Link to="/products" className="logo">
              <span className="logo-icon">🛍️</span>
              <span className="logo-text">STORE</span>
            </Link>

            <nav className="main-nav">
              <Link to="/products" className="nav-link">
                <span className="nav-icon">🏠</span>
                상품
              </Link>
              <Link to="/cart" className="nav-link">
                <span className="nav-icon">🛒</span>
                장바구니
              </Link>
              <Link to="/orders" className="nav-link">
                <span className="nav-icon">📦</span>
                주문내역
              </Link>
            </nav>

            <div className="user-nav">
              {!isLoading && (
                user ? (
                  <>
                    <span className="user-name">{user.name}님</span>
                    <button onClick={handleLogout} className="user-link logout">로그아웃</button>
                  </>
                ) : (
                  <>
                    <Link to="/signin" className="user-link">로그인</Link>
                    <Link to="/signup" className="user-link signup">회원가입</Link>
                  </>
                )
              )}
            </div>
          </div>
        </header>

        {/* Secondary Navigation for Admin */}
        <div className="admin-bar">
          <div className="admin-container">
            <span className="admin-label">관리자 메뉴:</span>
            <Link to="/product" className="admin-link">상품등록</Link>
            <Link to="/categories" className="admin-link">카테고리 등록</Link>
            <Link to="/deliveries/add" className="admin-link">배송지 등록</Link>
          </div>
        </div>

        <main className="main-content">
          <Routes>
            <Route path='/' element={<ProductList />} />
            <Route path='/products' element={<ProductList />} />
            <Route path='/products/:productId' element={<ProductDetail />} />
            <Route path='/categories' element={<AddCategory />} />
            <Route path='/signin' element={<SignIn />} />
            <Route path='/signup' element={<SignUp />} />
            <Route path='/cart/add/:productId' element={<AddCartItem />} />
            <Route path='/deliveries/add' element={<AddDelivery />} />
            <Route path='/cart' element={<CartItems />} />
            <Route path='/orders' element={<OrderList />} />
            <Route path='/product' element={<AddProduct />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-container">
            <div className="footer-section">
              <h4>STORE</h4>
              <p>최고의 쇼핑 경험을 제공합니다</p>
            </div>
            <div className="footer-section">
              <h4>고객 서비스</h4>
              <Link to="/orders">주문 조회</Link>
              <Link to="/cart">장바구니</Link>
            </div>
            <div className="footer-section">
              <h4>정보</h4>
              <Link to="/products">상품 목록</Link>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 STORE. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
