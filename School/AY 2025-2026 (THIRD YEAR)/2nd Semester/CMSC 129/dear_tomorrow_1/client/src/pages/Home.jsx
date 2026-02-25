import React from "react";
import "./Home.css";
import logoImage from "../assets/tomorrow-removebg-preview.png";
import FirstSentence from "../assets/jot.png";

function Home() {
  return (
    <div className="home-container">
      <div className="shapes">
        <div className="shape pink"><i className="fa-solid fa-envelope"></i></div>
        <div className="shape yellow"><i className="fa-solid fa-envelope"></i></div>
        <div className="shape green"><i className="fa-solid fa-envelope"></i></div>
        <div className="shape blue"><i className="fa-solid fa-envelope"></i></div>
        <div className="shape yellow-bg"></div>
        <div className="shape white"></div>

      </div>
      <div className="logo">
        <img src={logoImage} alt="Dear Tomorrow Logo" />
      </div>
      {/*<div className="jot">
        <img src={FirstSentence} alt="Jot" />
      </div>*/}
    </div>
  );
}

export default Home;