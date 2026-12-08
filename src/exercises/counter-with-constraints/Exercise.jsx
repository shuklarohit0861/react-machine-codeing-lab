import { useState } from "react";

export default function Exercise() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const increment = () => {
    setCount((prevCount) => prevCount + step);
  };

  const decrement = () => {
    setCount((prevCount) => Math.max(0, prevCount - step));
  };

  const reset = () => {
    setCount(0);
    setStep(1);
  };

  const onStepChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value > 0) {
      setStep(value);
    } else {
      setStep(1);
    }
  };

  return (
    <div>
      <h2>Counter with Constraints</h2>
      <p>Count: {count}</p>
      <div>
        <label htmlFor="countInput">Set Step: </label>
        <input
          type="number"
          id="countInput"
          value={step}
          min="1"
          step="1"
          onChange={onStepChange}
        />
      </div>
      <p>Constraints: Count cannot go below 0 </p>
      <div>
        <button onClick={decrement} disabled={count === 0}>
          Decrement
        </button>
        <button onClick={increment}>Increment</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}
