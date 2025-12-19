import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";
import "./App.css";
import "./index.css";
import CustomCursor from "./components/CustomCursor";

function App() {
  return (
    <Router>
      <CustomCursor />
      <div className="navbar-wrapper">
        <Navbar />
      </div>
      <AppRoutes />
    </Router>
  );
}

export default App;
