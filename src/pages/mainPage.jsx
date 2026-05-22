import React from 'react';
import ProjetCard from '../component/projetCard';
import projects from '../services/mainPage.service';
import '../style/mainPage.css';
import { useState } from 'react';
export default function MainPage() {
   
    const [selectedGenre, setSelectedGenre] = useState("web");

     const filteredProjects = projects.filter(
        (project) => project.genre === selectedGenre
    );
    console.log(projects.map(p => p.genre));
    console.log(selectedGenre);


    return (
        <div>
            <div className="projet-text">
                <h1>Mes Projets</h1>
            </div>

            <div className="filter-buttons">

                <button  className={selectedGenre === "web" ? "active" : ""} onClick={() => setSelectedGenre("web")}>
                    WEB
                </button>

                <button className={selectedGenre === "iot" ? "active" : ""} onClick={() => setSelectedGenre("iot")}>
                    IOT
                </button>

                <button className={selectedGenre === "jeux-video" ? "active" : ""} onClick={() => setSelectedGenre("jeux-video")}>
                    JEUX VIDEO
                </button>
                <button className={selectedGenre === "mobile" ? "active" : ""} onClick={() => setSelectedGenre("mobile")}>
                    MOBILE
                </button>

            </div>
           <div className="projet-section">
                {filteredProjects.map((project) => (
                    <ProjetCard
                        key={project.id}
                        title={project.title}
                        description={project.description}
                        imageUrl={project.imageUrl}
                        projectUrl={project.projectUrl}
                        tags={project.tags}
                    />
                ))}
           </div>
        </div>
    );
}