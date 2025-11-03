import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
    const linkStyle = {
        textDecoration: "none",
        color: "#333",
        fontWeight: 500,
        marginRight: "20px",
    };

    const activeStyle = {
        color: "#007bff",
        borderBottom: "2px solid #007bff",
    };

    return (
        <nav
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 40px",
                backgroundColor: "#f8f9fa",
                boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
            }}
        >
            <h2 style={{ margin: 0, color: "#007bff" }}>Interview Tracker</h2>

            <div>
                <NavLink
                    to="/"
                    style={({ isActive }) => (isActive ? { ...linkStyle, ...activeStyle } : linkStyle)}
                >
                    Dashboard
                </NavLink>

                <NavLink
                    to="/add-interview"
                    style={({ isActive }) => (isActive ? { ...linkStyle, ...activeStyle } : linkStyle)}
                >
                    Add Interview
                </NavLink>

                <NavLink
                    to="/interviews"
                    style={({ isActive }) => (isActive ? { ...linkStyle, ...activeStyle } : linkStyle)}
                >
                    All Interviews
                </NavLink>

                <NavLink
                    to="/practice-tracker"
                    style={({ isActive }) => (isActive ? { ...linkStyle, ...activeStyle } : linkStyle)}
                >
                    Practice Tracker
                </NavLink>
            </div>
        </nav>
    );

}

export default Navbar;