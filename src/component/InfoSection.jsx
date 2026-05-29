import React from "react";
import style from "../style/infoSection.module.css";
import AnimatedTitle from "./AnimatedTitle";

export default function InfoSection({ visible }) {
  return (
    <div className={style.container}>

      <div className={`${style.left} ${visible ? style.showLeft : ""}`}>
        <AnimatedTitle style={{ transitionDelay: `${20}ms` }}
                  text="Salut, je suis Développeur"
                  active={visible}
                />
        

        <p>
          Je crée des interfaces modernes avec React et des animations fluides.
        </p>

        <div className={style.buttons}>
          <button className={style.magnetic}>Projets</button>
          <button>Contact</button>
        </div>
      </div>

      <div className={`${style.right} ${visible ? style.showRight : ""}`}>
        <div className={style.card}>
          <h3>À propos</h3>
          <ul>
            <li>
                 Développeur full-stack spécialisé en développement backend et frontend d’applications web.
            </li>
            <li>
Backend : Java et Node.js pour la création d’API REST, logique métier et architectures scalables.
            </li>
            <li>
Frontend : React et Angular pour la conception d’interfaces dynamiques et maintenables.
            </li>
           




          </ul>
        </div>
      </div>

    </div>
  );
}