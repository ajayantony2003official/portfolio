import React from "react";
import "./Dashboard.css";
import MyExpertise from "../components/MyExpertise";
import Skils from "../components/skils/skils";
import Certificate from "../components/Certificate/Certificate";    

function Dashboard() {
    return (
        <div className="dashboard">
            <div className="headline main">Hey, i'm Ajay</div>
            <div className="headline sub">Developer Who Loves Clean Code & Great UX</div>
             <MyExpertise />
             <br />
             <Skils />
             <br />
             <Certificate />
        </div>
    );
}

export default Dashboard;
