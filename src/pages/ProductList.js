import React, { useState, useEffect } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/ProductList.css"

const ProductList = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const currentCategoryId = searchParams.get("categoryId") || "0";
  const navigate = useNavigate();

  useEffect(() => {
    console.log("useEffect 실행됨! categoryId:", currentCategoryId);

    const fetchCategory = async () => {
      try {
        const categoryResponse = await axios.get("http://localhost:8080/categories");
        setCategories(categoryResponse.data)
        
        console.log(categoryResponse);

        const productResponse = await axios.get(`http://localhost:8080/products/category/${currentCategoryId}`);

      console.log("요청한 categoryId:", currentCategoryId);
      console.log(productResponse);

        setProducts(productResponse.data);
      } catch (error) {
        console.error("데이터 로딩 실패:", error);
      }
    };
    fetchCategory();
  }, [currentCategoryId]);

  const handleCategoryClick = (id) => {
    console.log("카테고리 클릭:", id);
    setSearchParams({ categoryId: id });
  }

  const handleAddToCart = (e, productId) => {
    console.log(productId)
    e.preventDefault();
    navigate(`/cart/add/${productId}`);
  }

  return (
    <div className="container">
      <nav className="category-nav">
        <button
          className={`category-item ${currentCategoryId === "0" ? "active" : ""}`}
          onClick = {() => handleCategoryClick("0")}
        >
          전체
        </button>
        {categories.map((cat) => (
          <button 
            key={cat.id}
            className={`category-item ${currentCategoryId === String(cat.id) ? "active" : ""}`}
            onClick={() => handleCategoryClick(String(cat.id))}
          >
          {cat.name}
          </button>
        ))}
      </nav>
      
      <div className="product-grid">
        {
          products.length > 0 ? (
            products.map((product) => (
              <div key={product.id}>
                <Link to={`/products/${product.id}`} className="product-card">
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      className="product-image"
                    />
                  ) : (
                    <div className="product-image">📦</div>
                  )}
                  <div className="product-info">
                    <h3 className="product-name">{product.title}</h3>
                    <p className="product-price">{product.price}</p>
                  </div>
                </Link>
                <button onClick={(e) => handleAddToCart(e, product.id)}>
                  장바구니 담기
                </button>
              </div>
            ))
          ) : (
            <div className="no-items">카테고리에 상품이 없습니다</div>
          )}
      </div>
    </div>
  );

};

export default ProductList;