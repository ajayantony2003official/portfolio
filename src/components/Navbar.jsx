import React from "react";
import "./Navbar.css";
import Button from "./Button";

function Navbar() {
    const scrollToTop = () => {
        const root = document.getElementById("root");
        if (root) {
            root.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        }
    };

    return (
        <div className="navbar">
            <div className="logo">Ajayantony</div>

            <div className="links">
                <button
                    className="nav-link"
                    onClick={scrollToTop}
                    type="button"
                >
                    Home
                </button>

                <a href="#about">About</a>
                <a href="#contact">Contact</a>
            </div>

            <Button text="View Resume" onClick={() => { }} />
        </div>
    );
}

export default Navbar;
