const resultDisplay = document.getElementById('display');
const operationPreview = document.createElement('div');
operationPreview.id = 'operation-preview';
resultDisplay.before(operationPreview);

const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const clearButton = document.querySelector('.clear');
const equalButton = document.querySelector('.equal');
const decimalButton = document.querySelector('.decimal');
const backspaceButton = document.querySelector('.backspace');

let currentInput = '';
let firstOperand = '';
let currentOperator = '';
let isResultDisplayed = false;

const updateResultDisplay = (value) => {
    resultDisplay.textContent = value || '0';
};

const updateOperationPreview = () => {
    operationPreview.textContent =
        firstOperand && currentOperator
            ? `${firstOperand} ${currentOperator}`
            : '';
};

const operations = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '*': (a, b) => a * b,
    '/': (a, b) => (b === 0 ? 'Error: Divide by 0' : a / b),
};

const operate = (a, b, operator) => {
    a = parseFloat(a);
    b = parseFloat(b);
    return operations[operator](a, b);
};

numberButtons.forEach((button) =>
    button.addEventListener('click', () => {
        if (isResultDisplayed) {
            currentInput = '';
            isResultDisplayed = false;
        }
        currentInput += button.textContent;
        updateResultDisplay(currentInput);
    })
);

operatorButtons.forEach((button) =>
    button.addEventListener('click', () => {
        if (firstOperand && currentOperator && currentInput) {
            firstOperand = roundResult(operate(firstOperand, currentInput, currentOperator));
            updateResultDisplay(firstOperand);
        } else {
            firstOperand = currentInput;
        }

        currentOperator = button.textContent;
        currentInput = '';
        isResultDisplayed = false;
        updateOperationPreview();
    })
);

equalButton.addEventListener('click', () => {
    if (!firstOperand || !currentOperator || !currentInput) return;

    const result = operate(firstOperand, currentInput, currentOperator);
    updateResultDisplay(roundResult(result));
    operationPreview.textContent = `${firstOperand} ${currentOperator} ${currentInput} =`;
    firstOperand = result;
    currentInput = '';
    currentOperator = '';
    isResultDisplayed = true;
});

decimalButton.addEventListener('click', () => {
    if (!currentInput.includes('.')) {
        currentInput += '.';
        updateResultDisplay(currentInput);
    }
});

clearButton.addEventListener('click', () => {
    firstOperand = '';
    currentInput = '';
    currentOperator = '';
    isResultDisplayed = false;
    updateResultDisplay('0');
    operationPreview.textContent = '';
});

backspaceButton.addEventListener('click', () => {
    currentInput = currentInput.slice(0, -1);
    updateResultDisplay(currentInput);
});

const roundResult = (num) =>
    typeof num === 'string' ? num : Math.round(num * 10000) / 10000;
