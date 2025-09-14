import { useParams, Link } from "react-router-dom";

const products = [
  { id: 1, name: "Laptop Dell XPS 13", price: "35,000,000 VND", details: "Laptop cao cấp với thiết kế mỏng nhẹ"},
  { id: 2, name: "Iphone 14 Pro", price: "30,000,000 VND", details: "Iphone chất lượng cao"},
  { id: 3, name: "Samsung Galaxy S22", price: "25,000,000 VND", details: "Điện thoại chất lượng cao"},
  { id: 4, name: "Tai nghe Sony WH-1000XM4", price: "7,000,000 VND", details: "Tai nghe chất lượng cao"},
  { id: 5, name: "Apple Watch Series 8", price: "12,000,000 VND", details: "Đồng hồ điện tử chất lượng cao"},
];

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((u) => u.id === Number(id));

  if (!product) {
    return <h2 className="text-center mt-4">Sản phẩm không tồn tại</h2>;
  }

  return (
    <div className="container mt-4">
      <h4>Chi tiết Sản phẩm</h4>
      <p><strong>{product.name}</strong></p>
      <p>Giá: {product.price}</p>
      <p>Mô tả: {product.details}</p>
      <Link to={`/`}>
        Quay lại danh sách sản phẩm
      </Link>
    </div>
  );
}