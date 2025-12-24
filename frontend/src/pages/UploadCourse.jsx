import { useState } from "react";
import { Navigate } from "react-router-dom";
import "../styles/upload.css";

function UploadCourse() {
  const role = localStorage.getItem("role");

  // 🔐 PROTECTION
  if (role !== "prof") {
    return <Navigate to="/login" />;
  }

  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://127.0.0.1:8000/api/cours", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        titre,
        description,
        professeur_id: 2  // ← simple pour le projet
      }),
    })
      .then(res => res.json())
      .then(() => {
        alert("Cours ajouté avec succès ✅");
        setTitre("");
        setDescription("");
      })
      .catch(() => {
        alert("Erreur lors de l'ajout ❌");
      });
  };

  return (
    <div className="upload-container">
      <h2>Déposer un cours</h2>

      <form onSubmit={handleSubmit} className="upload-form">
        <input
          type="text"
          placeholder="Titre du cours (PHP, C++, Réseau)"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
          required
        />

        <textarea
          placeholder="Description du cours"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button type="submit">Ajouter</button>
      </form>
    </div>
  );
}

export default UploadCourse;
