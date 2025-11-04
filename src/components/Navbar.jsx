import React from "react";
import "./Navbar.css";
import Button from "./Button";

function Navbar() {
    return (
        <div className="navbar">
            <div className="logo">Ajayantony</div>
            <div className="links">
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
            </div>
            <Button text="Get Started" onClick={() => { }} />
        </div>
    );
}

export default Navbar;