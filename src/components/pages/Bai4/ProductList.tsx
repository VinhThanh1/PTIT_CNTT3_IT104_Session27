import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: string;
  details: string;
}

export default function ProductList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const products: Product[] = [
    { id: 1, name: "Laptop Dell XPS 13", price: "35,000,000 VND", details: "Laptop cao cấp với thiết kế mỏng nhẹ" },
    { id: 2, name: "Iphone 14 Pro", price: "30,000,000 VND", details: "Iphone" },
    { id: 3, name: "Samsung Galaxy S22", price: "25,000,000 VND", details: "Điện thoại" },
    { id: 4, name: "Tai nghe Sony WH-1000XM4", price: "7,000,000 VND", details: "Tai nghe" },
    { id: 5, name: "Apple Watch Series 8", price: "12,000,000 VND", details: "Đồng hồ điện tử" },
  ];

  const handleSearch = () => {
    if (searchTerm.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchTerm)}`);
    } else {
      navigate("/products");
    }
  };

  return (
    <main>
      <h3>Danh sách sản phẩm</h3>

      {/* 🔍 Search bar */}
      <div className="d-flex gap-2 p-3">
        <input
          type="text"
          className="form-control"
          placeholder="Tìm sản phẩm..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleSearch}>
          Tìm kiếm
        </button>
      </div>

      <div className="d-flex gap-3 p-4 flex-wrap">
        {products.map((product) => (
          <div key={product.id} className="border p-3" style={{ width: "250px" }}>
            <p><strong>{product.name}</strong></p>
            <p>Giá: {product.price}</p>
            <Link to={`/products/${product.id}`}>
              Xem chi tiết
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
