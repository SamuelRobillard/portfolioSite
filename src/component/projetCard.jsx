import React, { useRef } from "react";
import style from "../style/projetCard.module.css";

export default function ProjetCard({
  title,
  description,
  imageUrl,
  projectUrl,
  tags,
}) {
  const cardRef = useRef(null);

const handleMove = (e) => {
  const rect = cardRef.current.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const rotateX = -(y - rect.height / 2) / 50;
  const rotateY = (x - rect.width / 2) / 50;

  // 🎯 tilt
  cardRef.current.style.transform = `
    perspective(1000px)
    rotateX(${rotateX}deg)
    rotateY(${rotateY}deg)
    scale(1.03)
  `;

  // 🌟 glow position
  cardRef.current.style.setProperty("--x", `${x}px`);
  cardRef.current.style.setProperty("--y", `${y}px`);
};

  const reset = () => {
    cardRef.current.style.transform = `
      perspective(1000px)
      rotateX(0deg)
      rotateY(0deg)
      scale(1)
    `;
  };

  return (
    <div
      ref={cardRef}
      className={style.projectCard}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >

    <div className={style.glow}></div>

      <div className={style.projectImage}>
        <img src={imageUrl} alt={title} />

        <div className={style.overlay}>
          <a
            className={style.gitButton}
            href={projectUrl}
            target="_blank"
            rel="noreferrer"
          >
            <img src="../images/25231.png" alt="" />
            Code
          </a>
        </div>
      </div>

      <div className={style.projectContent}>
        <h2>{title}</h2>
        <p>{description}</p>

        <div className={style.tags}>
          {tags.map((tag, index) => (
            <span key={index}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}