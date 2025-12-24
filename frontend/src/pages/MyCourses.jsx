import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "../styles/dashboard.css";

function MyCourses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/cours")
      .then(res => res.json())
      .then(data => setCourses(data))
      .catch(err => console.error(err));
  }, []);

  const getImageBySubject = (title) => {
    const t = title.toLowerCase();

    if (t.includes("php"))
      return "https://images.unsplash.com/photo-1587620962725-abab7fe55159";

    if (t.includes("c++") || t.includes("cpp"))
      return "https://images.unsplash.com/photo-1515879218367-8466d910aaa4";

    if (t.includes("réseau") || t.includes("reseau"))
      return "https://images.unsplash.com/photo-1558494949-ef010cbdcc31";

    return "https://images.unsplash.com/photo-1513258496099-48168024aec0";
  };

  return (
    <div className="dashboard-container">
      <h2>Mes Matières</h2>

      <div className="modules-grid">
        {courses.map((c, i) => (
          <motion.div
            key={c.id}
            className="module-card"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
          >
            <img src={getImageBySubject(c.titre)} alt={c.titre} />
            <h3>{c.titre}</h3>
            <p>{c.description}</p>
            <small>Professeur : {c.professeur.nom}</small>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default MyCourses;
