// DOM Elements
const calculator = document.querySelector("table");
const display = document.getElementById("display");

// Variables - in the global scope, for data persistance
let num1 = "";
let num2 = "";
let displayText = "";
let operand = "";

// Event listener
calculator.addEventListener("click", handleClick);

// Event Handlers
function handleClick(evt) {
    // If not a td element return AKA do nothing (to not fire event if clicking display)
    if (evt.target.tagName !== "TD") return;

    try {
        // save current value to variable for ease of use
        let current = evt.target.textContent;

        if (current == "C") { // If current calculator button clicked is "C", clear all values
            num1 = "";
            num2 = "";
            operand = "";
            display.textContent = "0.00";
        } else if (
            current == Number(current) ||
            current == "." ||
            current == "0" ||
            current == "00"
        ) { // Else if a number/decimal value, construct your numbers

            if (operand) { // if operand is already set, build second number
                num2 += current;
            } else { // else build first number
                num1 += current;
            }

            // displays current calculation on DOM
            display.textContent = `${num1} ${operand} ${num2}`;

        } else {
            // else select operand OR calculate

            if (current == "=") { // If current is "=" run our calculate function
                if (!num1 || !num2 || !operand) // if not all values complete throw error
                    throw new Error(
                        `More information needed: Number 1 ${num1}, Operand ${operand}, Number 2 ${num2}`
                    );

                // run calculation and display on dom
                display.textContent = calculate(Number(num1), Number(num2), operand);

                //clear previous data
                num1 = "";
                num2 = "";
                operand = "";
            } else { // set operand & update display
                operand = current;
                display.textContent = `${num1} ${operand} ${num2}`;
            }
        }
    } catch (err) {
        console.error(`❌ Error: ${err.message}`);
        alert(`❌ Error: ${err.message}`);
    }
}

// Functions ------------------------------------------------------------------------------
//Function keyword, name of function, parenthases (w/ parameters), curly braces (code block)
function calculate(num1, num2, operand) {
    try {

        switch (operand) {
            case "+":
                return add(num1, num2);
            case "-":
                return subtract(num1, num2);
            case "/":
                return divide(num1, num2);
            case "*":
                return multiply(num1, num2);
            default:
                throw new Error(`Not a valid operand. Try Again.`);
        }

    } catch (err) {
        console.error(`❌ Error: ${err.message}`);
    }
}

// Helper Function
//Multiplication
function multiply(num1, num2) {
    return num1 * num2;
}

// Division
function divide(num1, num2) {
    if (num2 == 0) throw new Error(`Cannot Divide By Zero!`);

    return num1 / num2;
}

// Subtraction
function subtract(num1, num2) {
    return num1 - num2;
}

// Addition
function add(num1, num2) {
    return num1 + num2; //returning sum of 2 numbers
}