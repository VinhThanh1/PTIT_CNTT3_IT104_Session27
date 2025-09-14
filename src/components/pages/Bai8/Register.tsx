import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password || !confirm) {
      setError("Vui lòng nhập đầy đủ thông tin.");
      return;
    }
    if (password !== confirm) {
      setError("Mật khẩu nhập lại không khớp.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.some((user: any) => user.email === email)) {
      setError("Email đã tồn tại.");
      return;
    }
    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Đăng ký thành công! Hãy đăng nhập.");
    navigate("/login");
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      <div className="card p-4 shadow rounded-4" style={{ maxWidth: "400px", width: "100%" }}>
        <h4 className="card-title text-center mb-4 fw-semibold">Create account</h4>
        
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="form-label fw-medium">Your email</label>
            <input type="email" className="form-control" value={email}
              onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label fw-medium">Password</label>
            <input type="password" className="form-control" value={password}
              onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label fw-medium">Confirm Password</label>
            <input type="password" className="form-control" value={confirm}
              onChange={(e) => setConfirm(e.target.value)} required />
          </div>

          <button type="submit" className="btn btn-primary w-100">Create an account</button>
        </form>

        <p className="text-center text-muted mt-3">
          Already have an account?{" "}
          <Link to="/login" className="text-decoration-none">Login here</Link>
        </p>
      </div>
    </div>
  );
}
