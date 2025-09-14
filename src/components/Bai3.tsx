import { Routes, Route } from "react-router-dom";
import TaskList from "./pages/Bai3/TaskList";
import TaskDetail from "./pages/Bai3/TaskDetail";

export default function Bai3() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<TaskList />} />
        <Route path="/Tasks/:id" element={<TaskDetail />} />
      </Routes>
    </div>
  );
}

