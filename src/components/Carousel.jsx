import React, { useState, useEffect } from "react";

function Carousel({ delay = 1500, children, style }) {
  const [index, setIndex] = useState(0);

  const childrenComps = React.Children.toArray(children);
  const totalChildren = childrenComps.length;

  const next = () => setIndex((prev) => (prev + 1) % totalChildren);
  const prev = () =>
    setIndex((prev) => (prev - 1 + totalChildren) % totalChildren);

  useEffect(() => {
    if (totalChildren < 2) return;
    // let timer;
    // timer = setInterval(next, delay);
    // return () => clearInterval(timer);
    const id = setTimeout(next, delay);
    return () => clearTimeout(id);
  }, [delay, index, totalChildren]);

  return (
    <div
      style={{
        height: "90vh",
        alignItems: "center",
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
      }}
    >
      <div style={style}>{childrenComps[index]}</div>
      <div style={{ ...style, display: "flex", gap: "5px" }}>
        <button onClick={prev}>Previous</button>
        <button onClick={next}>Next</button>
      </div>
    </div>
  );
}

export default Carousel;
