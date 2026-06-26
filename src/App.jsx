import { useState } from "react";

export default function Calculator() {

  // Two things to remember:
  // 1. What number is on screen
  // 2. What was the first number + operator (like "5 +")
  const [screen, setScreen] = useState("0");
  const [saved, setSaved] = useState("");

  // When you press a number button
  function pressNumber(n) {
    if (screen === "0") {
      setScreen(n);          // replace 0 with the number
    } else {
      setScreen(screen + n); // add digit to end
    }
  }

  // When you press + - x ÷
  function pressOperator(op) {
    setSaved(screen + " " + op); // save "5 +"
    setScreen("0");              // clear screen
  }

  // When you press =
  function pressEquals() {
    const parts = saved.split(" ");  // ["5", "+"]
    const a  = parseFloat(parts[0]); // first number
    const op = parts[1];             // operator
    const b  = parseFloat(screen);   // second number

    let result = 0;
    if (op === "+") result = a + b;
    if (op === "-") result = a - b;
    if (op === "x") result = a * b;
    if (op === "÷") result = a / b;

    setScreen(String(result));
    setSaved("");
  }

  // When you press C (clear)
  function pressClear() {
    setScreen("0");
    setSaved("");
  }

  return (
    <div style={box}>

      {/* Screen */}
      <div style={screenStyle}>
        <div style={{ color: "#aaa", fontSize: 14 }}>{saved}</div>
        <div style={{ color: "white", fontSize: 40 }}>{screen}</div>
      </div>

      {/* Buttons */}
      <div style={grid}>
        <button style={grayBtn} onClick={pressClear}>C</button>
        <button style={grayBtn} onClick={() => setScreen(String(parseFloat(screen) * -1))}>+/-</button>
        <button style={grayBtn} onClick={() => setScreen(String(parseFloat(screen) / 100))}>%</button>
        <button style={orangeBtn} onClick={() => pressOperator("÷")}>÷</button>

        <button style={darkBtn} onClick={() => pressNumber("7")}>7</button>
        <button style={darkBtn} onClick={() => pressNumber("8")}>8</button>
        <button style={darkBtn} onClick={() => pressNumber("9")}>9</button>
        <button style={orangeBtn} onClick={() => pressOperator("x")}>x</button>

        <button style={darkBtn} onClick={() => pressNumber("4")}>4</button>
        <button style={darkBtn} onClick={() => pressNumber("5")}>5</button>
        <button style={darkBtn} onClick={() => pressNumber("6")}>6</button>
        <button style={orangeBtn} onClick={() => pressOperator("-")}>-</button>

        <button style={darkBtn} onClick={() => pressNumber("1")}>1</button>
        <button style={darkBtn} onClick={() => pressNumber("2")}>2</button>
        <button style={darkBtn} onClick={() => pressNumber("3")}>3</button>
        <button style={orangeBtn} onClick={() => pressOperator("+")}>+</button>

        <button style={{ ...darkBtn, gridColumn: "span 2", textAlign: "left", paddingLeft: 24 }} onClick={() => pressNumber("0")}>0</button>
        <button style={darkBtn} onClick={() => pressNumber(".")}>.</button>
        <button style={orangeBtn} onClick={pressEquals}>=</button>
      </div>

    </div>
  );
}

// ── Styles ─────────────────────────────────────────────────────────
const box = {
  display: "flex", flexDirection: "column", alignItems: "center",
  justifyContent: "center", minHeight: "100vh", background: "#1c1c1e"
};

const screenStyle = {
  background: "#2c2c2e", borderRadius: 16, padding: "16px 20px",
  width: 300, textAlign: "right", marginBottom: 12
};

const grid = {
  display: "grid", gridTemplateColumns: "repeat(4, 70px)",
  gap: 10, width: 300
};

const baseBtn   = { height: 70, borderRadius: 35, border: "none", fontSize: 22, cursor: "pointer", color: "white" };
const darkBtn   = { ...baseBtn, background: "#3a3a3c" };
const grayBtn   = { ...baseBtn, background: "#636366" };
const orangeBtn = { ...baseBtn, background: "#ff9f0a" };
