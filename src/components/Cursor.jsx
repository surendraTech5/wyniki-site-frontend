import React, { useEffect, useRef } from "react";

const Cursor = () => {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (cursorRef.current && ringRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
        ringRef.current.style.left = `${e.clientX}px`;
        ringRef.current.style.top = `${e.clientY}px`;
      }
    };

    const handleMouseOver = (e) => {
      if (e.target.closest("a") || e.target.closest("button")) {
        if (cursorRef.current && ringRef.current) {
          cursorRef.current.style.width = "20px";
          cursorRef.current.style.height = "20px";
          cursorRef.current.style.background = "#ce2b37";
          ringRef.current.style.borderColor = "rgba(206,43,55,.55)";
        }
      }
    };

    const handleMouseOut = (e) => {
      if (e.target.closest("a") || e.target.closest("button")) {
        if (cursorRef.current && ringRef.current) {
          cursorRef.current.style.width = "12px";
          cursorRef.current.style.height = "12px";
          cursorRef.current.style.background = "#009246";
          ringRef.current.style.borderColor = "rgba(0,146,70,.5)";
        }
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  return (
    <>
      <div className="cursor" ref={cursorRef}></div>
      <div className="cursor-ring" ref={ringRef}></div>
    </>
  );
};

export default Cursor;
