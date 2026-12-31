const previousOperandText = document.getElementById("previous-operand");
const currentOperandText = document.getElementById("current-operand");
const buttons = document.querySelectorAll(".btn");

let currentOperand = "0";
let previousOperand = "";
let operation = null;
let shouldResetScreen = false;

function updateDisplay() {
    currentOperandText.textContent = currentOperand;
    if (operation != null) {
        previousOperandText.textContent = `${previousOperand} ${operation}`;
    } else {
        previousOperandText.textContent = "";
    }
}

function appendNumber(number) {
    if (currentOperand === "Error") clear();
    if (shouldResetScreen) {
        currentOperand = "";
        shouldResetScreen = false;
    }
    if (number === "." && currentOperand.includes(".")) return;
    if (currentOperand === "0" && number !== ".") {
        currentOperand = number;
    } else {
        currentOperand += number;
    }
    updateDisplay();
}

function chooseOperator(op) {
    if (currentOperand === "Error") clear();
    if (operation !== null && !shouldResetScreen) {
        compute();
    }
    previousOperand = currentOperand;
    operation = op;
    shouldResetScreen = true;
    updateDisplay();
}

function compute() {
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    if (isNaN(prev) || isNaN(current) || operation === null) return;

    let result;
    switch (operation) {
        case "+":
            result = prev + current;
            break;
        case "−":
            result = prev - current;
            break;
        case "×":
            result = prev * current;
            break;
        case "÷":
            if (current === 0) {
                currentOperand = "Error";
                previousOperand = "";
                operation = null;
                shouldResetScreen = true;
                updateDisplay();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    // Round to avoid floating-point quirks like 0.1 + 0.2 = 0.30000000000000004
    currentOperand = String(Math.round(result * 1e10) / 1e10);
    operation = null;
    previousOperand = "";
    shouldResetScreen = true;
    updateDisplay();
}

function deleteLast() {
    if (currentOperand === "Error" || shouldResetScreen) {
        clear();
        return;
    }
    currentOperand = currentOperand.length > 1 ? currentOperand.slice(0, -1) : "0";
    updateDisplay();
}

function clear() {
    currentOperand = "0";
    previousOperand = "";
    operation = null;
    shouldResetScreen = false;
    updateDisplay();
}

// Button click events
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        if (button.dataset.number !== undefined) {
            appendNumber(button.dataset.number);
        } else if (button.dataset.operator !== undefined) {
            chooseOperator(button.dataset.operator);
        } else if (button.dataset.action === "equals") {
            compute();
        } else if (button.dataset.action === "clear") {
            clear();
        } else if (button.dataset.action === "delete") {
            deleteLast();
        }
    });
});

// Keyboard support
window.addEventListener("keydown", (e) => {
    if ((e.key >= "0" && e.key <= "9") || e.key === ".") {
        appendNumber(e.key);
    } else if (e.key === "+") {
        chooseOperator("+");
    } else if (e.key === "-") {
        chooseOperator("−");
    } else if (e.key === "*") {
        chooseOperator("×");
    } else if (e.key === "/") {
        e.preventDefault();
        chooseOperator("÷");
    } else if (e.key === "Enter" || e.key === "=") {
        compute();
    } else if (e.key === "Backspace") {
        deleteLast();
    } else if (e.key === "Escape") {
        clear();
    }
});