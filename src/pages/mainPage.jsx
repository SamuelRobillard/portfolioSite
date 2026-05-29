import React, { useEffect, useRef } from "react";
import Navbar from "../component/navbar";
import ProjetSection from "../component/ProjetSection";
import InfoSection from "../component/InfoSection";
import ContactSection from "../component/ContactSection";
import { useScrollReveal } from "../component/useScrollReveal";
import style from "../style/mainPage.module.css";
import { useMagnetic } from "../component/useMagnetic";
export default function MainPage() {
  const visible = useScrollReveal();
    useMagnetic();

  
   

  return (
    <div>

    
      <div className={style.container}>

        <Navbar />

        <section
          id="info"
          className={`${style.reveal} ${visible.info ? style.show : ""}`}
        >
          <InfoSection visible={visible.info} />
        </section>

        <section
          id="projets"
          className={`${style.reveal} ${visible.projets ? style.show : ""}`}
        >
          <ProjetSection visible={visible.projets} />
        </section>

        <section
          id="contact"
          className={`${style.reveal} ${visible.contact ? style.show : ""}`}
        >
          <ContactSection visible={visible.contact} />
        </section>

      </div>
    </div>
  );
}