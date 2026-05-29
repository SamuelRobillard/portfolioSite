import React from "react";
import style from "../style/animatedTitle.module.css";

export default function AnimatedTitle({ text, active }) {
  return (
    <h1 className={style.title}>
      {text.split("").map((letter, index) => (
        <span
          key={index}
          className={`${style.letter} ${active ? style.show : ""}`}
          style={{ transitionDelay: `${index * 30}ms` }}
        >
          {letter === " " ? "\u00A0" : letter}
        </span>
      ))}
    </h1>
  );
}