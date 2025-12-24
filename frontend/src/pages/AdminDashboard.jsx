import { motion } from "framer-motion";
import "../styles/dashboard.css";

const admins = [
  { title:"Gérer Professeurs", img:"/assets/prof.jpg" },
  { title:"Gérer Modules", img:"/assets/cours.jpg" },
  { title:"Gérer Groupes", img:"/assets/td.jpg" },
];

function AdminDashboard() {
  return (
    <div className="dashboard-container">
      <h2>Dashboard Admin </h2>
      <div className="modules-grid">
        {admins.map((a,i)=>(
          <motion.div key={i} className="module-card"
            whileHover={{ scale:1.05, rotateY:5 }}
            initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.2 }}
          >
            <img src={a.img} alt={a.title}/>
            <h3>{a.title}</h3>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;
