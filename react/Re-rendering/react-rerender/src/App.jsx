import React, { useState } from "react";
import "./App.css";


function ColorBox({ color }) {
  console.log(`Re-rendered ColorBox: ${color}`);
  return (
    <div
      style={{
        backgroundColor: color,
        width: "80px",
        height: "80px",
        borderRadius: "8px",
        margin: "5px",
        boxShadow: "0 0 6px rgba(0,0,0,0.2)",
      }}
    ></div>
  );
}


const OptimizedColorBox = React.memo(ColorBox);

export default function App() {
  console.log("Parent App rendered!");

  const [colors, setColors] = useState(["#e74c3c", "#3498db", "#f1c40f"]);
  const [title, setTitle] = useState("My Color Palette");
  const [optimized, setOptimized] = useState(false);

  const addColor = () => {
    const randomColor = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
    setColors([...colors, randomColor]);
  };

  const ChildComponent = optimized ? OptimizedColorBox : ColorBox;

  return (
    <div className="container">
      <h1>{optimized ? "Optimized" : " Unoptimized"} Rendering</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Edit title..."
        className="title-input"
      />

      <button className="add-btn" onClick={addColor}>
        Add Random Color
      </button>

      <button
        className="toggle-btn"
        onClick={() => setOptimized(!optimized)}
      >
        {optimized ? "Switch to Unoptimized" : "Switch to Optimized"}
      </button>

      <div className="box-container">
        {colors.map((c, i) => (
          <ChildComponent key={i} color={c} />
        ))}
      </div>
    </div>
  );
}
