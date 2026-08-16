import React from "react";

function BgColor({ color, setColor }) {
  const colors = ["#6C63FF", "#FF6584", "#00B894", "#0984E3", "#FDCB6E"];

  return (
    <div className="color-box">
      <h2>🎨 Background Color Changer</h2>
      <p>Choose your favorite color</p>

      <div className="color-buttons">
        {colors.map((item) => (
          <button
            key={item}
            className="color-btn"
            style={{ backgroundColor: item }}
            onClick={() => setColor(item)}
          ></button>
        ))}
      </div>

      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />

      <p className="selected">
        Selected Color: <b>{color}</b>
      </p>
    </div>
  );
}

export default BgColor;