import { motion } from "framer-motion";
import "../styles/home.css";

function Home() {
  return (
    <div className="home-container">
      <motion.div
        className="home-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1>Plateforme de partage des cours</h1>
        <p>Accédez facilement aux supports pédagogiques</p>
      </motion.div>
    </div>
  );
}

export default Home;
