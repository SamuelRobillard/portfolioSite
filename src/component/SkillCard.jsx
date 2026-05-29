import React, { useState } from "react";
import style from "../style/skillsCard.module.css";

export default function SkillsCard() {
  const [mode, setMode] = useState("backend");

  const backendSkills = [
    "Java",
    "Node.js",
    "Spring Boot",
    "REST API",
    "SQL / NoSQL",
    "Architecture"
  ];

  const frontendSkills = [
    "React",
    "Angular",
    "JavaScript",
    "HTML / CSS",
    "UI/UX",
    "Animations"
  ];

  const skills = mode === "backend" ? backendSkills : frontendSkills;

  return (
    <div className={style.card}>

      <div className={style.toggle}>
        <button
          className={mode === "backend" ? style.active : ""}
          onClick={() => setMode("backend")}
        >
          Backend
        </button>

        <button
          className={mode === "frontend" ? style.active : ""}
          onClick={() => setMode("frontend")}
        >
          Frontend
        </button>
      </div>

      <h2>{mode === "backend" ? "Backend Skills" : "Frontend Skills"}</h2>

      <div className={style.skills}>
        {skills.map((skill, index) => (
          <span key={index} className={style.skill}>
            {skill}
          </span>
        ))}
      </div>

    </div>
  );
}