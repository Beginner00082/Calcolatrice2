const resultElement = document.getElementById('result');
const operationElement = document.getElementById('operation');
const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const equalsButton = document.getElementById('equals');
const clearButton = document.getElementById('clear');
const deleteButton = document.getElementById('delete');

let currentInput = '0';
let previousInput = '';
let operation = null;
let shouldResetScreen = false;

function updateDisplay() {
    // Riduce font se il numero è troppo lungo - così non si allarga nulla
    if (currentInput.length > 9) {
        resultElement.classList.add('small');
    } else {
        resultElement.classList.remove('small');
    }

    resultElement.innerText = currentInput;

    if (operation!= null) {
        operationElement.innerText = `${previousInput} ${getDisplayOperator(operation)}`;
    } else {
        operationElement.innerText = '';
    }

    // Micro animazione seria
    resultElement.classList.add('result-update');
    setTimeout(() => resultElement.classList.remove('result-update'), 200);
}

function getDisplayOperator(op) {
    const operators = { '+': '+', '-': '−', '*': '×', '/': '÷', '%': '%' };
    return operators[op] || op;
}

function appendNumber(number) {
    if (currentInput === '0' || shouldResetScreen) {
        currentInput = '';
        shouldResetScreen = false;
    }
    if (number === '.' && currentInput.includes('.')) return;
    if (currentInput.length >= 12) return; // Limite per stabilità

    currentInput += number;
}

function chooseOperation(op) {
    if (currentInput === '') return;
    if (previousInput!== '') {
        compute();
    }
    operation = op;
    previousInput = currentInput;
    shouldResetScreen = true;
}

function compute() {
    let computation;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case '+': computation = prev + current; break;
        case '-': computation = prev - current; break;
        case '*': computation = prev * current; break;
        case '/':
            if (current === 0) {
                currentInput = 'Errore';
                operation = null;
                previousInput = '';
                shouldResetScreen = true;
                return;
            }
            computation = prev / current;
            break;
        case '%': computation = prev % current; break;
        default: return;
    }

    // Easter egg elegante per mamma ❤️
    if (computation === 23 || computation === 71) {
        currentInput = 'O nummr tuoij';
    } else {
        // Arrotonda per evitare decimali infiniti
        currentInput = Math.round(computation * 100000000) / 100000000;
        currentInput = currentInput.toString();
    }

    operation = null;
    previousInput = '';
    shouldResetScreen = true;
}

function clear() {
    currentInput = '0';
    previousInput = '';
    operation = null;
}

function deleteNumber() {
    if (shouldResetScreen) return;
    currentInput = currentInput.toString().slice(0, -1);
    if (currentInput === '') currentInput = '0';
}

// Event listeners
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        appendNumber(button.dataset.number);
        updateDisplay();
    });
});

operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        chooseOperation(button.dataset.operator);
        updateDisplay();
    });
});

equalsButton.addEventListener('click', () => {
    compute();
    updateDisplay();
});

clearButton.addEventListener('click', () => {
    clear();
    updateDisplay();
});

deleteButton.addEventListener('click', () => {
    deleteNumber();
    updateDisplay();
});

updateDisplay();
