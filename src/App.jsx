import { useState } from "react";
import "./App.css";

function App() {

  const [count, setCount] = useState(0);

  function increase() {
    setCount(prev => prev + 1);
  }

  function decrease() {
    setCount(prev => prev - 1);
  }

  function reset() {
    setCount(0);
  }

  return (
    <div className="container">

      <h1>React Counter App</h1>

      <h2>Count: {count}</h2>

      <div className="buttons">

        <button onClick={increase}>
          Increase
        </button>

        <button onClick={decrease}>
          Decrease
        </button>

        <button onClick={reset}>
          Reset
        </button>

      </div>

    </div>
  );
}

export default App;