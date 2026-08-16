import React, { useState } from "react";
import BgColor from "./BgColor";
import "./App.css";

function App() {
  const [color, setColor] = useState("#6C63FF");

  return (
    <div className="app" style={{ backgroundColor: color }}>
      <BgColor color={color} setColor={setColor} />
    </div>
  );
}

export default App;