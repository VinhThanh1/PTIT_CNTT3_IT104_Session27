import { Routes, Route } from "react-router-dom";
import ProductList from "./pages/Bai2/ProductList";
import ProductDetail from "./pages/Bai2/ProductDetail";
import "./pages/Bai2/Bai2.css"

export default function Bai2() {
  return (
    <div>
      <nav>
        <h1>Trang chi tiết sản phẩm</h1>
        <p>Danh sách sản phẩm</p>
      </nav>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetail />} />
      </Routes>
    </div>
  );
}

