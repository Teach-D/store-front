import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import '../styles/AddProduct.css';

const AddProduct = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [product, setProduct] = useState({
    title: "",
    price: 0,
    description: "",
    categoryId: "",
    quantity: 0
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoryResponse = await axios.get("http://localhost:8080/categories");
        // API 응답 구조에 따라 데이터 설정
        const categoryData = categoryResponse.data.result || categoryResponse.data || [];
        setCategories(Array.isArray(categoryData) ? categoryData : []);
      } catch (error) {
        console.error("카테고리를 불러오는데 실패했습니다.", error);
        setCategories([]); // 에러 시 빈 배열로 설정
      }
    }
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: name === "price" || name === "quantity" ?  Number(value) : value
    }));
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      // 이미지 미리보기 생성
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!product.categoryId) {
      alert("카테고리를 선택해주세요")
      return;
    }

    try {
      const formData = new FormData();

      // product 데이터를 JSON으로 변환하여 Blob으로 추가
      const productBlob = new Blob([JSON.stringify(product)], { type: "application/json" });
      formData.append("product", productBlob);

      // 이미지 파일이 있으면 추가
      if (imageFile) {
        formData.append("image", imageFile);
      }

      const response = await axios.post("http://localhost:8080/products", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      if (response.status === 201 || response.status === 200) {
        alert("상품이 성공적으로 등록되었습니다.");
        navigate("/products");
      }
    } catch (error) {
      console.error("상품 등록 에러:", error);
      alert("상품 등록에 실패했습니다.");
    }
  }

  return (
    <div className="add-product-container">
      <h2>상품 추가</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>상품명</label>
          <input name="title" value={product.title} onChange={handleChange} required placeholder="상품 이름을 입력하세요" />
        </div>

        <div className="form-group">
          <label>카테고리</label>
          <select name="categoryId" value={product.categoryId} onChange={handleChange} required>
            <option value="">카테고리 선택</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>가격</label>
          <input type="number" name="price" value={product.price} onChange={handleChange} required placeholder="0" />
        </div>

        <div className="form-group">
          <label>수량</label>
          <input type="number" name="quantity" value={product.quantity} onChange={handleChange} required placeholder="0" />
        </div>

        <div className="form-group">
          <label>설명</label>
          <textarea name="description" value={product.description} onChange={handleChange} required placeholder="상품 설명을 입력하세요" rows="4" />
        </div>

        <div className="form-group">
          <label>상품 이미지</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {imagePreview && (
            <div className="image-preview">
              <img src={imagePreview} alt="미리보기" />
            </div>
          )}
        </div>

        <button type="submit">상품 등록</button>
      </form>
    </div>
  )
}



export default AddProduct