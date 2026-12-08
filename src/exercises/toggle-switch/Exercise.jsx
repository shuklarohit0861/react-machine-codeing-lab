
import { useState } from "react";
import "./toggle-switch.css";

export default function Exercise() {
  const [isOn, setIsOn] = useState(false);

  const toggleSwitch = (e) => {
    setIsOn(e.target.checked);
  };

  return (
    <div className="toggle-container">
      <label className="toggle-switch">
        <input
          type="checkbox"
          checked={isOn}
          onChange={toggleSwitch}
          aria-label="Toggle switch"
        />

        <span className="slider">
          <span className="slider-text">
            {isOn ? "ON" : "OFF"}
          </span>
        </span>
      </label>

      <p>Status: {isOn ? "Enabled" : "Disabled"}</p>
    </div>
  );
}
