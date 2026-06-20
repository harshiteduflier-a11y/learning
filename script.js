const display = document.getElementById("display");
const keysContainer = document.querySelector(".keys");

let expression = "0";

function updateDisplay() {
  display.value = expression;
}

function resetCalculator() {
  expression = "0";
  updateDisplay();
}

function deleteLastCharacter() {
  if (expression.length <= 1) {
    expression = "0";
  } else {
    expression = expression.slice(0, -1);
  }
  updateDisplay();
}

function appendValue(value) {
  if (expression === "0" && value !== ".") {
    expression = value;
  } else {
    expression += value;
  }
  updateDisplay();
}

function calculateResult() {
  try {
    const safeExpression = expression.replace(/%/g, "/100");
    const result = Function("return " + safeExpression)();
    if (!Number.isFinite(result)) {
      throw new Error("Invalid calculation");
    }
    expression = String(result);
  } catch (error) {
    expression = "Error";
  }
  updateDisplay();
}

keysContainer.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const action = button.dataset.action;
  const value = button.dataset.value;

  if (expression === "Error" && action !== "clear") {
    expression = "0";
  }

  if (action === "clear") {
    resetCalculator();
    return;
  }

  if (action === "delete") {
    deleteLastCharacter();
    return;
  }

  if (action === "equals") {
    calculateResult();
    return;
  }

  if (value) {
    appendValue(value);
  }
});

window.addEventListener("keydown", (event) => {
  const allowed = "0123456789.+-*/%";
  if (allowed.includes(event.key)) {
    appendValue(event.key);
    return;
  }

  if (event.key === "Enter" || event.key === "=") {
    calculateResult();
    return;
  }

  if (event.key === "Backspace") {
    deleteLastCharacter();
    return;
  }

  if (event.key === "Escape") {
    resetCalculator();
  }
});
