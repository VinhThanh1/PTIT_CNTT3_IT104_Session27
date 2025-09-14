import { Link } from "react-router-dom";

interface IDataTask {
  id: number;
  title: string;
  description: string;
}

export default function TaskList() {
  const tasks: IDataTask[] = [
    { id: 1, title: "Học react router", description: "Làm quen vói Dynamic route và useNavigate" },
    { id: 2, title: "Ôn lại tailwind", description: "Thực hành tạo UI cơ bản bằng Tailwind CSS" },
    { id: 3, title: "Hoàn thành BTVN", description: "Đẩy code lên github và nộp bài" },
  ];

  return (
    <main className="d-flex flex-column align-items-center">
      <h3>Danh sách công việc</h3>
      <div className="d-flex flex-column gap-3 p-4 align-items-center">
        {tasks.map((task) => (
          <div key={task.id} className="border p-3" style={{ width: "250px" }}>
            <p><strong>{task.title}</strong></p>
            <p>{task.description}</p>
            <Link to={`/Tasks/${task.id}`}>
              Xem chi tiết
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}

