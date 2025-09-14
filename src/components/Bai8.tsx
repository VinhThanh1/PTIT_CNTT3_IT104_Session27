import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Bai8/Login";
import Register from "./pages/Bai8/Register";

export default function Bai8() {
  return (
      <Routes>
        <Route path="/" element={<Navigate to="/register" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
  );
}


