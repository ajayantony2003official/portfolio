import React from "react";
import "./Dashboard.css";
import Button from "../components/Button";
import MyExpertise from "../components/MyExpertise";

function Dashboard() {
    return (
        <div className="dashboard">
            <div className="headline main">Hey, i'm Ajay</div>
            <div className="headline sub">Developer Who Loves Clean Code & Great UX</div>
            <div className="subheadline">I specialize in crafting modern Flutter and React applications with scalable Java Spring Boot backends. Always learning, always building, always improving.</div>
            <br /> <br />
            <div className="button-group">
                <Button text="View Resume" onClick={() => { }} />
                <Button text="View Projects" onClick={() => { }} />
            </div>
             <MyExpertise />
        </div>
    );
}

export default Dashboard;
