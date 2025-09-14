import { Routes, Route } from "react-router-dom";
import ProductList from "./pages/Bai4/ProductList";
import ProductDetail from "./pages/Bai4/ProductDetail";
import "./pages/Bai4/Bai4.css"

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