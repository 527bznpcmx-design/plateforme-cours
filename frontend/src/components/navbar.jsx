import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="logo">
        PlateformeCours 🌸
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>

        {!role && (
          <li><Link to="/login">Login</Link></li>
        )}

        {role === "student" && (
          <li><Link to="/student/dashboard">Espace Élève</Link></li>
        )}

        {role === "prof" && (
          <>
            <li><Link to="/prof/dashboard">Dashboard Prof</Link></li>
            <li><Link to="/prof/upload">Upload</Link></li>
          </>
        )}

        {role && (
          <li>
            <button className="logout-btn" onClick={logout}>
              Déconnexion
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
