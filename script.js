const resultElement = document.getElementById('result');
const expressionElement = document.getElementById('expression');
const clearButton = document.getElementById('clear');
const buttons = document.querySelectorAll('.btn');

let currentOperand = '0';
let previousOperand = '';
let currentOperator = null;
let shouldResetScreen = false;

function updateDisplay() {
  resultElement.innerText = formatNumber(currentOperand);
  if (currentOperator != null) {
    expressionElement.innerText = `${formatNumber(previousOperand)} ${getOperatorSymbol(currentOperator)}`;
  } else {
    expressionElement.innerText = '';
  }
  
  // Adjust font size based on length
  if (currentOperand.length > 11) {
    resultElement.className = 'result xsmall';
  } else if (currentOperand.length > 8) {
    resultElement.className = 'result small';
  } else {
    resultElement.className = 'result';
  }
}

function formatNumber(number) {
  if (number === '' || number === null || number === undefined) return '';
  if (number === '-' || number === 'Error') return number;
  
  const stringNumber = number.toString();
  const integerDigits = parseFloat(stringNumber.split('.')[0]);
  const decimalDigits = stringNumber.split('.')[1];
  
  let integerDisplay;
  if (isNaN(integerDigits)) {
    integerDisplay = '0';
  } else {
    integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
  }
  
  if (decimalDigits != null) {
    return `${integerDisplay}.${decimalDigits}`;
  } else {
    if (stringNumber.includes('.')) return `${integerDisplay}.`;
    return integerDisplay;
  }
}

function getOperatorSymbol(op) {
  switch (op) {
    case 'add': return '+';
    case 'subtract': return '−';
    case 'multiply': return '×';
    case 'divide': return '÷';
    default: return '';
  }
}

function appendNumber(number) {
  if (number === '.' && currentOperand.includes('.')) return;
  if (shouldResetScreen || currentOperand === 'Error') {
    currentOperand = number === '.' ? '0.' : number;
    shouldResetScreen = false;
  } else {
    if (currentOperand === '0' && number !== '.') {
      currentOperand = number;
    } else {
      if (currentOperand.replace(/[^0-9]/g, '').length >= 15) return;
      currentOperand = currentOperand.toString() + number.toString();
    }
  }
  
  clearButton.innerText = 'C';
  updateDisplay();
}

function chooseOperation(operator) {
  if (currentOperand === 'Error') currentOperand = '0';
  if (currentOperand === '' && currentOperator !== null) {
    currentOperator = operator;
    updateDisplay();
    return;
  }
  if (currentOperand === '') return;
  if (previousOperand !== '') {
    calculate();
  }
  currentOperator = operator;
  previousOperand = currentOperand;
  shouldResetScreen = true;
  updateDisplay();
}

function calculate() {
  let computation;
  const prev = parseFloat(previousOperand);
  const current = parseFloat(currentOperand);
  
  if (isNaN(prev) || isNaN(current)) return;
  
  switch (currentOperator) {
    case 'add':
      computation = prev + current;
      break;
    case 'subtract':
      computation = prev - current;
      break;
    case 'multiply':
      computation = prev * current;
      break;
    case 'divide':
      if (current === 0) {
        computation = "Error";
      } else {
        computation = prev / current;
      }
      break;
    default:
      return;
  }
  
  if (computation === "Error") {
    currentOperand = "Error";
  } else {
    currentOperand = Math.round(computation * 1000000000) / 1000000000;
    currentOperand = currentOperand.toString();
  }
  
  currentOperator = null;
  previousOperand = '';
  shouldResetScreen = true;
  updateDisplay();
}

function clear() {
  currentOperand = '0';
  previousOperand = '';
  currentOperator = null;
  clearButton.innerText = 'AC';
  updateDisplay();
}

function deleteLast() {
  if (shouldResetScreen || currentOperand === 'Error') {
    clearButton.innerText = 'AC';
    return;
  }
  currentOperand = currentOperand.toString().slice(0, -1);
  if (currentOperand === '' || currentOperand === '-') {
    currentOperand = '0';
  }
  if (currentOperand === '0') {
    clearButton.innerText = 'AC';
  }
  updateDisplay();
}

function handleNegate() {
  if (currentOperand === '0' || currentOperand === 'Error') return;
  if (currentOperand.toString().startsWith('-')) {
    currentOperand = currentOperand.toString().slice(1);
  } else {
    currentOperand = '-' + currentOperand;
  }
  updateDisplay();
}

function handlePercent() {
  if (currentOperand === 'Error') return;
  const current = parseFloat(currentOperand);
  if (isNaN(current)) return;
  currentOperand = (current / 100).toString();
  updateDisplay();
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    button.classList.add('pressed');
    setTimeout(() => button.classList.remove('pressed'), 100);

    const action = button.dataset.action;
    const value = button.dataset.value;
    
    if (value !== undefined) {
      appendNumber(value);
    } else if (action === 'clear') {
      if (clearButton.innerText === 'C') {
        currentOperand = '0';
        clearButton.innerText = 'AC';
        updateDisplay();
      } else {
        clear();
      }
    } else if (action === 'negate') {
      handleNegate();
    } else if (action === 'percent') {
      handlePercent();
    } else if (action === 'calculate') {
      calculate();
    } else {
      chooseOperation(action);
      
      buttons.forEach(btn => btn.classList.remove('active-op'));
      button.classList.add('active-op');
    }
    
    if (value !== undefined || action === 'calculate' || action === 'clear') {
      buttons.forEach(btn => btn.classList.remove('active-op'));
    }
  });
});

document.addEventListener('keydown', (e) => {
  let key = e.key;
  
  if (/[0-9\.]/.test(key)) {
    e.preventDefault();
    appendNumber(key);
    triggerButtonEffect(`[data-value="${key}"]`);
    buttons.forEach(btn => btn.classList.remove('active-op'));
  } else if (key === '+' || key === '-' || key === '*' || key === '/') {
    e.preventDefault();
    let action = '';
    if (key === '+') action = 'add';
    if (key === '-') action = 'subtract';
    if (key === '*') action = 'multiply';
    if (key === '/') action = 'divide';
    chooseOperation(action);
    triggerButtonEffect(`[data-action="${action}"]`);
    
    buttons.forEach(btn => btn.classList.remove('active-op'));
    const btn = document.querySelector(`[data-action="${action}"]`);
    if(btn) btn.classList.add('active-op');
  } else if (key === 'Enter' || key === '=') {
    e.preventDefault();
    calculate();
    triggerButtonEffect(`[data-action="calculate"]`);
    buttons.forEach(btn => btn.classList.remove('active-op'));
  } else if (key === 'Backspace') {
    e.preventDefault();
    deleteLast();
  } else if (key === 'Escape') {
    e.preventDefault();
    clear();
    triggerButtonEffect(`[data-action="clear"]`);
  }
});

function triggerButtonEffect(selector) {
  const button = document.querySelector(selector);
  if (button) {
    button.classList.add('pressed');
    setTimeout(() => button.classList.remove('pressed'), 100);
  }
}

clear();
