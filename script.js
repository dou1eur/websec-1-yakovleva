const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const operation = document.getElementById('operation');
const button = document.getElementById('button');
const historyArea = document.getElementById('historyArea');
const currentResult = document.getElementById('currentResult');

let history = [];

let isFirstCalculation = true;

function isValidNumber(str) {
    if (!str || str.trim() === '') return false;
    str = str.trim();
    if (str === '-' || str === '.' || str === '-.') return false;
    
    let hasDigit = false;
    let dotCount = 0;
    
    for (let i = 0; i < str.length; i++) {
        let c = str[i];
        if (i === 0 && c === '-') continue;
        if (c === '.') {
            dotCount++;
            if (dotCount > 1) return false;
            continue;
        }
        if (c >= '0' && c <= '9') {
            hasDigit = true;
        } else {
            return false;
        }
    }
    return hasDigit;
}

function removeErrorStyle() {
    num1.classList.remove('error');
    num2.classList.remove('error');
}

function showError(message) {
    currentResult.textContent = message;
}

function updateHistoryAndResult(a, op, b, result) {
    let opSymbol = '';
    switch(op) {
        case '+': opSymbol = '+'; break;
        case '-': opSymbol = '-'; break;
        case '*': opSymbol = '*'; break;
        case '/': opSymbol = '/'; break;
    }
    
    let historyItem = `${a} ${opSymbol} ${b} = ${result}`;
    
    history.push(historyItem);
    if (history.length > 2) history.shift();
    
    if (history.length > 0) {
        historyArea.innerHTML = history.join('<br>');
    } else {
        historyArea.innerHTML = '';
    }
    
    currentResult.textContent = result;
}

function calculate() {
    let val1 = num1.value;
    let val2 = num2.value;
    let op = operation.value;
    
    removeErrorStyle();
    
    if (!val1.trim() || !val2.trim()) {
        if (!val1.trim()) num1.classList.add('error');
        if (!val2.trim()) num2.classList.add('error');
        showError('заполните поле');
        return;
    }
    
    if (!isValidNumber(val1) || !isValidNumber(val2)) {
        if (!isValidNumber(val1)) num1.classList.add('error');
        if (!isValidNumber(val2)) num2.classList.add('error');
        showError('введите число');
        return;
    }
    
    let a = parseFloat(val1);
    let b = parseFloat(val2);
    let result;
    
    switch(op) {
        case '+': result = a + b; break;
        case '-': result = a - b; break;
        case '*': result = a * b; break;
        case '/':
            if (b === 0) {
                num2.classList.add('error');
                showError('на 0 делить нельзя');
                return;
            }
            result = a / b;
            break;
    }
    
    let format = (n) => Number.isInteger(n) ? n : parseFloat(n.toFixed(10)).toString();
    let formattedResult = format(result);
    
    updateHistoryAndResult(val1, op, val2, formattedResult);
}

button.onclick = calculate;

document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') calculate();
});

[num1, num2].forEach(input => {
    input.addEventListener('input', function() {
        this.classList.remove('error');
    });
});

window.onload = function() {
    historyArea.innerHTML = '';
    currentResult.textContent = '';
};