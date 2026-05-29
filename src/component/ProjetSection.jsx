import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import style from "../style/ProjetSection.module.css";
import projects from "../services/mainPage.service";
import ProjetCard from "./projetCard";
import { useEffect } from "react";
import AnimatedTitle from "./AnimatedTitle";
export default function ProjetSection({visible}) {

  useEffect(() => {
  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    const bg = document.querySelector(`.${style.background}`);
    if (bg) {
      bg.style.transform = `translate(${x}px, ${y}px) scale(1.1)`;
    }
  };

  window.addEventListener("mousemove", handleMouseMove);

  return () => window.removeEventListener("mousemove", handleMouseMove);
}, []);
  const [selectedGenre, setSelectedGenre] = useState("web");

  const filteredProjects = projects.filter(
    (project) => project.genre === selectedGenre
  );

  return (
    <div className={style.page}>

      {/* BACKGROUND OVERLAY PARALLAX */}
      <div className={style.background}></div>
      <div className={style.overlay}></div>

      {/* TITLE */}
      <motion.div
        
        className={style.projetText}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <AnimatedTitle
          text="Mes Projets"
          active={visible}
        />
      </motion.div>

      {/* FILTERS */}
      <motion.div className={style.filterButtons}>
        {["web", "iot", "jeux-video", "mobile"].map((genre) => (
          <button
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            className={`${style.filterBtn} ${
              selectedGenre === genre ? style.active : ""
            }`}
          >
            {genre.toUpperCase()}
        </button>
        ))}
      </motion.div>

      {/* PROJECTS */}
      <div className={style.projetSection}>
        <AnimatePresence mode="wait">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <ProjetCard {...project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
}