import React from "react";
import style from "../style/navbar.module.css";
export default function Navbar() {

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};
    return (
 <nav className={style.navbar}>


  <ul className={style.navlinks}>
        <button
        className={style.magnetic}
        data-magnetic="true"
        onClick={() => scrollTo("info")}
        >
        Info
        </button>

        <button
        className={style.magnetic}
        data-magnetic="true"
        onClick={() => scrollTo("projets")}
        >
        Projets
        </button>

        <button
        className={style.magnetic}
        data-magnetic="true"
        onClick={() => scrollTo("contact")}
        >
        Contact
        </button>
  </ul>


</nav>
    );
}