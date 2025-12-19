import React from "react";
import "./skils.css";

function Skils() {
    const skills = [
        "Flutter",
        "Dart",
        "Java",
        "Spring Boot",
        "CI CD",
        "React",
        "JavaScript",
        "Firebase",
        "Git",
        "MongoDB",
        "MySQL",
        "PostgreSQL",
        "Docker",
    ];

    return (
        <div className="skils" style={{ paddingLeft: "40px", paddingRight: "40px" }}>
            <div className="skils-row">

                <div className="skils-title">
                    Technical Skills
                </div>

                <div className="skils-marquee">
                    <div className="skils-track">
                        {[...skills, ...skills].map((skill, index) => (
                            <div key={index} className="skils-box">
                                {skill}
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Skils;
