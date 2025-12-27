class Calculator {
    constructor(previousOperandElement, currentOperandElement, historyListElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.historyListElement = historyListElement;
        this.clear();
        this.loadHistory();
    }

    clear() {
        this.currentOperand = '';
        this.previousOperand = '';
        this.operation = undefined;
        this.updateDisplay();
    }

    delete() {
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        this.updateDisplay();
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        this.currentOperand = this.currentOperand.toString() + number.toString();
        this.updateDisplay();
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
        this.updateDisplay();
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);

        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '*':
                computation = prev * current;
                break;
            case '/':
                computation = prev / current;
                break;
            case '^':
                computation = Math.pow(prev, current);
                break;
            default:
                return;
        }

        this.addToHistory(`${prev} ${this.operation} ${current} = ${this.formatNumber(computation)}`);
        this.currentOperand = this.formatNumber(computation);
        this.operation = undefined;
        this.previousOperand = '';
        this.updateDisplay();
    }

    computeScientific(operation) {
        let result;
        const current = parseFloat(this.currentOperand);

        if (isNaN(current)) return;

        switch (operation) {
            case 'sqrt':
                result = Math.sqrt(current);
                this.addToHistory(`√${current} = ${this.formatNumber(result)}`);
                break;
            case 'sin':
                result = Math.sin(this.toRad(current));
                this.addToHistory(`sin(${current}°) = ${this.formatNumber(result)}`);
                break;
            case 'cos':
                result = Math.cos(this.toRad(current));
                this.addToHistory(`cos(${current}°) = ${this.formatNumber(result)}`);
                break;
            case 'tan':
                result = Math.tan(this.toRad(current));
                this.addToHistory(`tan(${current}°) = ${this.formatNumber(result)}`);
                break;
            case 'asin':
                result = this.toDeg(Math.asin(current));
                this.addToHistory(`asin(${current}) = ${this.formatNumber(result)}°`);
                break;
            case 'acos':
                result = this.toDeg(Math.acos(current));
                this.addToHistory(`acos(${current}) = ${this.formatNumber(result)}°`);
                break;
            case 'atan':
                result = this.toDeg(Math.atan(current));
                this.addToHistory(`atan(${current}) = ${this.formatNumber(result)}°`);
                break;
            case 'log':
                result = Math.log10(current);
                this.addToHistory(`log(${current}) = ${this.formatNumber(result)}`);
                break;
            case 'ln':
                result = Math.log(current);
                this.addToHistory(`ln(${current}) = ${this.formatNumber(result)}`);
                break;
            case 'factorial':
                result = this.factorial(Math.floor(current));
                this.addToHistory(`${current}! = ${result}`);
                break;
            case '1/x':
                result = 1 / current;
                this.addToHistory(`1/${current} = ${this.formatNumber(result)}`);
                break;
            case 'abs':
                result = Math.abs(current);
                this.addToHistory(`|${current}| = ${this.formatNumber(result)}`);
                break;
            case 'percent':
                result = current / 100;
                this.addToHistory(`${current}% = ${this.formatNumber(result)}`);
                break;
            case 'π':
                this.currentOperand = this.formatNumber(Math.PI);
                this.updateDisplay();
                return;
            case 'e':
                this.currentOperand = this.formatNumber(Math.E);
                this.updateDisplay();
                return;
            case 'deg':
                result = this.toDeg(current);
                this.currentOperand = this.formatNumber(result);
                this.updateDisplay();
                return;
            default:
                return;
        }

        if (result !== undefined) {
            this.currentOperand = this.formatNumber(result);
            this.updateDisplay();
        }
    }

    factorial(n) {
        if (n < 0) return NaN;
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }

    toRad(degrees) {
        return degrees * (Math.PI / 180);
    }

    toDeg(radians) {
        return radians * (180 / Math.PI);
    }

    formatNumber(number) {
        if (isNaN(number)) return '';
        if (!Number.isFinite(number)) return number.toString();
        
        // Format large/small numbers
        if (Math.abs(number) > 1e10 || (Math.abs(number) < 1e-10 && number !== 0)) {
            return number.toExponential(10).replace(/\.?0+e/, 'e');
        }
        
        // Limit decimal places
        const rounded = parseFloat(number.toPrecision(15));
        return rounded.toString();
    }

    updateDisplay() {
        this.currentOperandElement.innerHTML = this.currentOperand || '0';
        if (this.operation != null) {
            this.previousOperandElement.innerHTML = 
                `${this.previousOperand} ${this.operation}`;
        } else {
            this.previousOperandElement.innerHTML = '';
        }
    }

    addToHistory(calculation) {
        let history = JSON.parse(localStorage.getItem('calculatorHistory')) || [];
        history.unshift({
            calculation: calculation,
            timestamp: new Date().toLocaleTimeString()
        });
        // Keep only last 50 calculations
        history = history.slice(0, 50);
        localStorage.setItem('calculatorHistory', JSON.stringify(history));
        this.displayHistory();
    }

    loadHistory() {
        this.displayHistory();
    }

    displayHistory() {
        const history = JSON.parse(localStorage.getItem('calculatorHistory')) || [];
        this.historyListElement.innerHTML = '';
        
        if (history.length === 0) {
            this.historyListElement.innerHTML = '<p style="color: var(--text-secondary); font-size: 13px;">No history yet</p>';
            return;
        }

        history.forEach((item, index) => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.innerHTML = `
                <div>${item.calculation}</div>
                <div style="font-size: 11px; color: var(--text-secondary); margin-top: 4px;">${item.timestamp}</div>
            `;
            historyItem.addEventListener('click', () => {
                const result = item.calculation.split('=')[1].trim();
                this.currentOperand = result;
                this.updateDisplay();
            });
            this.historyListElement.appendChild(historyItem);
        });
    }

    clearHistory() {
        localStorage.removeItem('calculatorHistory');
        this.displayHistory();
    }
}

// Initialize Calculator
const previousOperandElement = document.getElementById('previousOperand');
const currentOperandElement = document.getElementById('currentOperand');
const historyListElement = document.getElementById('historyList');
const calculator = new Calculator(previousOperandElement, currentOperandElement, historyListElement);

// Number Buttons
document.querySelectorAll('[data-number]').forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.dataset.number);
    });
});

// Operator Buttons
document.querySelectorAll('[data-operation]').forEach(button => {
    button.addEventListener('click', () => {
        const operation = button.dataset.operation;

        switch (operation) {
            case 'ac':
                calculator.clear();
                break;
            case 'delete':
                calculator.delete();
                break;
            case '=':
                calculator.compute();
                break;
            case 'percent':
                calculator.computeScientific('percent');
                break;
            default:
                if (['+', '-', '*', '/', '^'].includes(operation)) {
                    calculator.chooseOperation(operation);
                } else {
                    calculator.computeScientific(operation);
                }
        }
    });
});

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Load saved theme preference
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
});

// Mode Toggle (Standard vs Scientific)
const modeToggle = document.getElementById('modeToggle');
const standardButtons = document.querySelector('.standard-buttons');
const scientificButtons = document.getElementById('scientificButtons');
const historyPanel = document.getElementById('historyPanel');
let isScientificMode = false;

modeToggle.addEventListener('click', () => {
    isScientificMode = !isScientificMode;
    
    if (isScientificMode) {
        scientificButtons.classList.remove('hidden');
        historyPanel.classList.add('show');
        modeToggle.textContent = 'Standard';
        calculator.loadHistory();
    } else {
        scientificButtons.classList.add('hidden');
        historyPanel.classList.remove('show');
        modeToggle.textContent = 'Scientific';
    }
});

// Clear History Button
document.getElementById('clearHistory').addEventListener('click', () => {
    if (confirm('Are you sure you want to clear the history?')) {
        calculator.clearHistory();
    }
});

// Keyboard Support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') calculator.appendNumber(e.key);
    if (e.key === '.') calculator.appendNumber('.');
    if (e.key === '+' || e.key === '-') calculator.chooseOperation(e.key);
    if (e.key === '*') {
        e.preventDefault();
        calculator.chooseOperation('*');
    }
    if (e.key === '/') {
        e.preventDefault();
        calculator.chooseOperation('/');
    }
    if (e.key === 'Enter') {
        e.preventDefault();
        calculator.compute();
    }
    if (e.key === 'Backspace') {
        e.preventDefault();
        calculator.delete();
    }
    if (e.key.toLowerCase() === 'c') {
        e.preventDefault();
        calculator.clear();
    }
});

// Prevent accidental text selection
document.addEventListener('selectstart', (e) => {
    if (e.target.closest('.calculator')) {
        e.preventDefault();
    }
});
