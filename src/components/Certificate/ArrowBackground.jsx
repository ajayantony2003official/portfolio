import { useEffect, useRef } from "react";
import "./ArrowBackground.css";
import arrow from "../../assets/arrow.png";

function ArrowBackground() {
    const containerRef = useRef(null);
    const rafRef = useRef(null);
    const angleRef = useRef(0);

    useEffect(() => {
        const container = containerRef.current;
        const topleftArrows = container.querySelectorAll(".arrow-tl");
        const botrightArrows = container.querySelectorAll(".arrow-br");

        const animate = () => {
            angleRef.current += 0.0010; // Slower individual progress increment since it maps to a range
            const progressBase = angleRef.current;
            const radius = 400; // User preferred radius

            // --- Top-Left Group ---
            // Visible arc: roughly 0 to 90 degrees (plus some buffer)
            // Let's say range is -0.5 to 2.0 radians (~ -28deg to 114deg) to cover corner nicely
            const startAngleTL = -0.5;
            const endAngleTL = 2.0;
            const totalRangeTL = endAngleTL - startAngleTL;

            topleftArrows.forEach((arrow, i) => {
                // Distribute arrows evenly across the timeline (0 to 1)
                const offset = i * (1 / topleftArrows.length);
                const loopProgress = (progressBase + offset) % 1; // 0 -> 1 representation

                const angle = startAngleTL + loopProgress * totalRangeTL;

                const x = radius * Math.cos(angle);
                const y = radius * Math.sin(angle);

                arrow.style.transform = `
                    translate(${x}px, ${y}px)
                    rotate(${angle * (180 / Math.PI) + 90}deg)
                `;

                // Optional: Fade in/out at edges
                const distanceFromEdge = Math.min(loopProgress, 1 - loopProgress);
                arrow.style.opacity = distanceFromEdge < 0.1 ? distanceFromEdge * 10 : 1;
            });

            // --- Bottom-Right Group ---
            const { clientWidth: w, clientHeight: h } = container;
            // Visible arc: PI to 1.5 PI (plus buffer)
            // Range: PI - 0.5 to 1.5PI + 0.5
            const startAngleBR = Math.PI - 0.5;
            const endAngleBR = 1.5 * Math.PI + 0.5;
            const totalRangeBR = endAngleBR - startAngleBR;

            botrightArrows.forEach((arrow, i) => {
                const offset = i * (1 / botrightArrows.length);
                const loopProgress = (progressBase + offset) % 1;

                const angle = startAngleBR + loopProgress * totalRangeBR;

                const x = w + radius * Math.cos(angle);
                const y = h + radius * Math.sin(angle);

                arrow.style.transform = `
                    translate(${x - 30}px, ${y - 30}px) 
                    rotate(${angle * (180 / Math.PI) + 90}deg)
                `;

                // Optional: Fade in/out at edges
                const distanceFromEdge = Math.min(loopProgress, 1 - loopProgress);
                arrow.style.opacity = distanceFromEdge < 0.1 ? distanceFromEdge * 10 : 1;
            });

            rafRef.current = requestAnimationFrame(animate);
        };

        rafRef.current = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(rafRef.current);
        };
    }, []);

    // Helper to generate arrows
    const renderArrows = (className, count = 6) =>
        Array.from({ length: count }).map((_, i) => (
            <img
                key={i}
                src={arrow}
                alt=""
                className={`arrow ${className}`}
                style={{ top: 0, left: 0 }} // Initial position, moved by JS
            />
        ));

    return (
        <div ref={containerRef} className="arrow-container">
            <div className="center-text">
                View Certificates
            </div>

            {/* Top Left Arrows */}
            {renderArrows("arrow-tl", 8)}

            {/* Bottom Right Arrows */}
            {renderArrows("arrow-br", 8)}
        </div>
    );
}

export default ArrowBackground;
