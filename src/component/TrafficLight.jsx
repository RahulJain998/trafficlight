import React, { useState, useEffect, useRef } from "react";
import "./TrafficLight.scss"; // import SCSS

const TrafficLight = () => {
  const [light, setLight] = useState("green"); // default
  const timerRef = useRef(null);

  const stages = [
    { color: "green", duration: 120000 },  
    { color: "yellow", duration: 30000 }, 
    { color: "red", duration: 10000 },   
  ];

  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    startTimer();
    return () => clearTimeout(timerRef.current);
  }, [stageIndex]);

  const startTimer = () => {
    clearTimeout(timerRef.current);
    const currentStage = stages[stageIndex];
    setLight(currentStage.color);

    timerRef.current = setTimeout(() => {
      goToNextStage();
    }, currentStage.duration);
  };

  const goToNextStage = () => {
    setStageIndex((prev) => (prev + 1) % stages.length);
  };

  return (
    <div className="traffic-container">
      {/* Traffic Light */}
      <div className="traffic-light">
        <div className={`light green ${light === "green" ? "active" : ""}`}></div>
        <div className={`light yellow ${light === "yellow" ? "active" : ""}`}></div>
        <div className={`light red ${light === "red" ? "active" : ""}`}></div>    
      </div>

      {/* Next Stage Button */}
      <button className="next-btn" onClick={goToNextStage}>
        Next Stage
      </button>
    </div>
  );
};

export default TrafficLight;
