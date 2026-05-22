import React from "react";
import "../style/projetCard.css";
export default function ProjetCard({ title, description, imageUrl, projectUrl, tags }) {
    return (
     <div className="project-card">
    <div className="project-image">
        <img src={imageUrl} alt={title} />
            <div className="overlay">
                    
                    <a  className="git-button" href={projectUrl} target="_blank">
                    
                      <img src="../images/25231.png" alt="" />  Code
                    </a>

                    

                </div>
    </div>

    <div className="project-content">
        <h2>{title}</h2>

        <p>{description}</p>

        <div className="tags">
            {tags.map((tag, index) => (
                <span key={index}>{tag}</span>
            ))}
        </div>
    </div>
</div>
    );
}