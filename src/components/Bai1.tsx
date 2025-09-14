import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Bai1/Home";
import About from "./pages/Bai1/About";
import Contact from "./pages/Bai1/Contact";
import './pages/Bai1/Bai1.css'

export default function Bai1() {
  return (
    <div>
      <nav>
        <NavLink to="/" className="text-white">Home</NavLink>
        <NavLink to="/about" className="text-white">About</NavLink>
        <NavLink to="/contact" className="text-white">Contact</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
    
  );
}
