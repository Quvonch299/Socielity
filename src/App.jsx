import React, { useState } from "react";

export default function MobileCalculator() {
  const [display, setDisplay] = useState("0");

  const append = (val) => {
    if (display === "0" && val !== ".") setDisplay(val);
    else setDisplay(display + val);
  };

  const clearAll = () => setDisplay("0");

  const deleteLast = () => {
    if (display.length === 1) setDisplay("0");
    else setDisplay(display.slice(0, -1));
  };

  const toggleSign = () => {
    if (display !== "0") {
      if (display.startsWith("-")) setDisplay(display.slice(1));
      else setDisplay("-" + display);
    }
  };

  const calculate = () => {
    try {
      // eslint-disable-next-line no-eval
      const result = eval(display);
      setDisplay(result.toString());
    } catch {
      setDisplay("Error");
    }
  };

  const buttons = [
    ["C", "Del", "±", "/"],
    ["7", "8", "9", "*"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "="],
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 font-sans">
      <div className="bg-black text-white text-right text-4xl rounded-3xl w-80 p-6 mb-6 shadow-lg">
        {display}
      </div>

      <div className="w-80 grid grid-cols-4 gap-3">
        {buttons.flat().map((btn, idx) => {
          const onClick = () => {
            if (btn === "C") clearAll();
            else if (btn === "Del") deleteLast();
            else if (btn === "±") toggleSign();
            else if (btn === "=") calculate();
            else append(btn);
          };

          const btnStyle =
            btn === "C" || btn === "Del"
              ? "bg-gray-400 text-black"
              : btn === "="
              ? "bg-orange-500 text-white col-span-2"
              : /[/*\-+]/.test(btn)
              ? "bg-orange-400 text-white"
              : "bg-gray-200 text-black";

          return (
            <button
              key={idx}
              onClick={onClick}
              className={`${btnStyle} p-5 rounded-full text-xl shadow-md hover:scale-105 transform transition`}
            >
              {btn}
            </button>
          );
        })}
      </div>
    </div>
  );
}
