import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-container">
      <h2>Counter App</h2>

      <h1 className="counter-number">Counter: {count}</h1>

      <div className="counter-buttons">
        <button onClick={() => setCount(prev => prev + 1)}>+</button>

        <button
          onClick={() =>
            setCount(prev => (prev > 0 ? prev - 1 : 0))
          }
        >
          -
        </button>

        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}

export default Counter;