import { useEffect, useState } from "react";
import "./traffic-light.css";

const lights = [
  { name: "Red", color: "red", duration: 4000 },
  { name: "Yellow", color: "yellow", duration: 500 },
  { name: "Green", color: "green", duration: 3000 },
];

export default function TrafficLight() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setActive((prev) => (prev + 1) % lights.length);
    }, lights[active].duration);

    return () => clearTimeout(timer);
  }, [active]);

  return (
    <div>
      <p role="status" aria-live="polite">
        {lights[active].name} light
      </p>

      <div aria-hidden="true" className="traffic-light">
        {lights.map((light, index) => (
          <div
            key={light.name}
            className="light"
            style={{
              background:
                active === index ? light.color : "#333",
            }}
          />
        ))}
      </div>
    </div>
  );
}