import { useState } from "react";
import style from "./Counter.module.scss";

export default function Counter() {
  const [count, setCount] = useState(0);
  let countColor = "#333";
  if (count > 0) {
    countColor = "#28a745";
  } else if (count < 0) {
    countColor = "#dc3545";
  }

  return (
    <div className={style["counter-container"]}>
      <h1>Counter App</h1>
      <div className={style["box"]}>
        <h2 style={{ color: countColor }}>{count}</h2>
        <button onClick={() => setCount(count - 1)}></button>
        <button onClick={() => setCount(0)}>Reset</button>
        <button onClick={() => setCount(count + 1)}></button>
      </div>
    </div>
  );
}
