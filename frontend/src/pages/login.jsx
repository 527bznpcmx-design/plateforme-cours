import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

function Login() {
  const [role, setRole] = useState("student");
  const [code, setCode] = useState("");
  const navigate = useNavigate();

  const PROFESSOR_CODE = "PROF123";

  const handleLogin = () => {
    if (role === "prof") {
      if (code !== PROFESSOR_CODE) {
        alert("Code professeur incorrect");
        return;
      }
      localStorage.setItem("role", "prof");
      navigate("/prof/dashboard");
    } else {
      localStorage.setItem("role", "student");
      navigate("/student/dashboard");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Connexion</h2>

        <label>Je suis :</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="student">Élève</option>
          <option value="prof">Professeur</option>
        </select>

        {role === "prof" && (
          <input
            type="password"
            placeholder="Code professeur"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
        )}

        <button onClick={handleLogin}>Se connecter</button>
      </div>
    </div>
  );
}

export default Login;
