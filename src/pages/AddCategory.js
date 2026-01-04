import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import '../styles/AddCategory.css';

const AddCategory = () => {
  const [name, setName] = useState("")
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8080/categories", { name: name });

      if (response.status === 201 || response.status === 200) {
        setName("")
      }
      navigate('/')
    } catch (error) {
      alert("카테고리 등록에 실패했습니다.")
    }
  };

  return (
    <div className="add-category-container">
      <h2>카테고리 추가</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="카테고리 이름을 입력하세요"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <button type="submit">등록</button>
      </form>
    </div>
  )

}

export default AddCategory