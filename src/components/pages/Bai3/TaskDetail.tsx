import { useParams, Link } from "react-router-dom";

const tasks = [
  { id: 1, title: "Học react router", description: "Làm quen vói Dynamic route và useNavigate" },
    { id: 2, title: "Ôn lại tailwind", description: "Thực hành tạo UI cơ bản bằng Tailwind CSS" },
    { id: 3, title: "Hoàn thành BTVN", description: "Đẩy code lên github và nộp bài" },
];

export default function TaskDetail() {
  const { id } = useParams<{ id: string }>();
  const task = tasks.find((u) => u.id === Number(id));

  if (!task) {
    return <h2 className="text-center mt-4">Sản phẩm không tồn tại</h2>;
  }

  return (
    <div className="d-flex justify-content-center">
      <div className="card shadow" style={{ width: "300px" }}>
        <div className="card-body">
          <h5 className="card-title">{task.title}</h5>
          <p className="card-text">{task.description}</p>
          <Link to="/" className="btn btn-primary">
            Quay lại
          </Link>
        </div>
      </div>
    </div>
  );
}