import { Link } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  price: string;
  details: string;
}

export default function ProductList() {
  const users: Product[] = [
    { id: 1, name: "Laptop Dell XPS 13", price: "35,000,000 VND", details: "Laptop cao cấp với thiết kế mỏng nhẹ" },
    { id: 2, name: "Iphone 14 Pro", price: "30,000,000 VND", details: "Iphone" },
    { id: 3, name: "Samsung Galaxy S22", price: "25,000,000 VND", details: "Điện thoại" },
    { id: 4, name: "Tai nghe Sony WH-1000XM4", price: "7,000,000 VND", details: "Tai nghe" },
    { id: 5, name: "Apple Watch Series 8", price: "12,000,000 VND", details: "Đồng hồ điện tử" },
  ];

  return (
    <main>
      <h3>Danh sách sản phẩm</h3>
      <div className="d-flex gap-3 p-4">
        {users.map((user) => (
          <div key={user.id} className="border p-3" style={{ width: "250px" }}>
            <p><strong>{user.name}</strong></p>
            <p>Giá: {user.price}</p>
            <Link to={`/products/${user.id}`}>
              Xem chi tiết
            </Link>
          </div>
        ))}
      </div>
    </main>
    
  );
}

