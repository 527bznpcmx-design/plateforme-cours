import { Navigate, Link } from "react-router-dom";

function ProfessorDashboard() {
  const role = localStorage.getItem("role");

  if (role !== "prof") {
    return <Navigate to="/login" />;
  }

  return (
    <div className="dashboard-container">
      <h2>Espace Professeur</h2>

      <div className="modules-grid">
        <Link to="/prof/courses" className="module-card">
          <h3>Mes cours</h3>
        </Link>

        <Link to="/prof/upload" className="module-card">
          <h3>Déposer un cours</h3>
        </Link>
      </div>
    </div>
  );
}

export default ProfessorDashboard;
