import React, { useState } from "react";
import "./Counter.css";
const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>{count}</p>
      <div className="btn">
        <button className="btn-kurang" onClick={() => setCount(count - 1)}>
          Kurang
        </button>
        <button className="btn-tambah" onClick={() => setCount(count + 1)}>
          Tambah
        </button>
      </div>
    </div>
  );
};

export default Counter;
