import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar">
      {/* LOGO */}
      <div className="logo">
        🏠 <span>GHARLELO</span>
      </div>

      <div>
        <Link to="/">Home</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Sign Up</Link>
      </div>
    </div>
  );
}
