const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

// Update display
function updateDisplay() {
  display.value = currentInput || "0";
}

// Calculate expression
function calculate() {
  try {
    const result = eval(currentInput);
    currentInput = result;
    updateDisplay();
  } catch {
    currentInput = "Error";
    updateDisplay();
  }
}

// Button clicks
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if (value === "C") {
      currentInput = "";
    } else if (value === "=") {
      calculate();
    } else {
      currentInput += value;
    }
    updateDisplay();
  });
});

// Keyboard input
document.addEventListener("keydown", (e) => {
  const allowed = "0123456789+-*/.=cC".split("");
  if (allowed.includes(e.key)) {
    if (e.key === "Enter" || e.key === "=") calculate();
    else if (e.key.toLowerCase() === "c") currentInput = "";
    else if (e.key === ".") currentInput += ".";
    else currentInput += e.key;
    updateDisplay();
  }
});
