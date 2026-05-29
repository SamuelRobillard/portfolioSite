import React, { useState } from "react";
import style from "../style/contactSection.module.css";
import { FaGithub, FaLinkedin, FaDiscord } from "react-icons/fa";
export default function ContactSection({ visible }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <div className={style.container}>

      {/* CARD 1 - LEFT */}
      <div className={`${style.card} ${style.left} ${visible ? style.showLeft : ""}`}>
        <h3>Contact</h3>
        <p>Une idée de projet ou collaboration ?</p>

        <div className={style.info}>
          <p>📍 Québec, Canada</p>
          <p>💻 Full-stack dev</p>
          <p>⚡ Réponse rapide</p>
        </div>
      </div>

      {/* CARD 2 - CENTER */}
      <form
        className={`${style.card} ${style.center} ${visible ? style.showCenter : ""}`}
        onSubmit={handleSubmit}
      >
        <h3>Message</h3>

        <input
          name="name"
          placeholder="Nom"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Message"
          value={form.message}
          onChange={handleChange}
        />

        <button type="submit">Envoyer</button>
      </form>

      {/* CARD 3 - RIGHT */}
      <div className={`${style.card} ${style.right} ${visible ? style.showRight : ""}`}>
        <h3>Réseaux</h3>

     

            <button className={style.socialBtn}>
                <FaGithub className={style.icon} />
                GitHub
            </button>

            <button className={style.socialBtn}>
                <FaLinkedin className={style.icon} />
                LinkedIn
            </button>

            <button className={style.socialBtn}>
                <FaDiscord className={style.icon} />
                Discord
            </button>
            </div>
      </div>

  
  );
}