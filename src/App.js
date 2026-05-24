import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [count, setCount] = useState(0);
  const increment = () => setCount(count + 1);
  const decrement = () => {
    setCount(count - 1);
    if (count <= 0) {
      setCount(0);
    }
  };
  const reset = () => setCount(0);
  return (
    <div className="container">
      <h1>Digital Counter App</h1>
      <div>
        <p>Current Count: {count}</p>

        <button onClick={increment} className="btn increment ">
          Increment
        </button>
        {(count !== 0) && (
        <button onClick={decrement} className="btn decrement none">
          Decrement
        </button>
          )}
        {(count !== 0) && (
          <button onClick={reset} className="btn">
            Reset
          </button>
        )}
      </div>
    </div>
  );
};

export default App;
