import React, { useEffect, useState } from "react";
import "./Navbar.css";
import Button from "./Button";

function Navbar() {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const certificateSection = document.getElementById("certificate");
            if (!certificateSection) return;

            const rect = certificateSection.getBoundingClientRect();
            const navbarHeight = 80; // Approximate height with margins

            // Check if navbar (top of screen) overlaps with certificate section
            // We consider 'overlap' if the top of the viewport is within the section
            // or if the section covers the navbar area.
            // rect.top is distance from top of viewport to top of section.
            // rect.bottom is distance from top of viewport to bottom of section.

            // If section top is near top of screen (or scrolled past) AND section bottom is still below navbar
            if (rect.top <= navbarHeight && rect.bottom >= navbarHeight) {
                setIsDark(true);
            } else {
                setIsDark(false);
            }
        };

        // The scroll container is #root (defined in App.css), not window
        const root = document.getElementById("root");
        if (root) {
            root.addEventListener("scroll", handleScroll, { passive: true });
        }

        // Also call once on mount to set initial state
        handleScroll();

        return () => {
            if (root) {
                root.removeEventListener("scroll", handleScroll);
            }
        };
    }, []);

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
        <div className={`navbar ${isDark ? "dark" : ""}`}>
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
