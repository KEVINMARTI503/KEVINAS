// Variables globales
let currentInput = '';
let operator = '';
let previousInput = '';

// Credenciales de usuario (en una aplicación real, esto estaría en un servidor)
const validCredentials = {
    username: 'admin',
    password: '123456'
};

// Elementos del DOM
const loginScreen = document.getElementById('login-screen');
const calculatorScreen = document.getElementById('calculator-screen');
const loginForm = document.getElementById('login-form');
const errorMessage = document.getElementById('error-message');
const logoutBtn = document.getElementById('logout-btn');
const display = document.getElementById('display');

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Verificar si ya está logueado
    if (localStorage.getItem('isLoggedIn') === 'true') {
        showCalculator();
    }
    
    // Login form submit
    loginForm.addEventListener('submit', handleLogin);
    
    // Logout button
    logoutBtn.addEventListener('click', handleLogout);
    
    // Keyboard support para la calculadora
    document.addEventListener('keydown', handleKeyboard);
});

// Función para manejar el login
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username === validCredentials.username && password === validCredentials.password) {
        // Login exitoso
        localStorage.setItem('isLoggedIn', 'true');
        showCalculator();
        clearLoginForm();
    } else {
        // Login fallido
        showError('Usuario o contraseña incorrectos');
    }
}

// Función para manejar el logout
function handleLogout() {
    localStorage.removeItem('isLoggedIn');
    showLogin();
    clearCalculator();
}

// Función para mostrar la pantalla de login
function showLogin() {
    loginScreen.classList.add('active');
    calculatorScreen.classList.remove('active');
}

// Función para mostrar la calculadora
function showCalculator() {
    loginScreen.classList.remove('active');
    calculatorScreen.classList.add('active');
    display.focus();
}

// Función para mostrar errores
function showError(message) {
    errorMessage.textContent = message;
    setTimeout(() => {
        errorMessage.textContent = '';
    }, 3000);
}

// Función para limpiar el formulario de login
function clearLoginForm() {
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    errorMessage.textContent = '';
}

// Función para limpiar la calculadora
function clearCalculator() {
    currentInput = '';
    operator = '';
    previousInput = '';
    display.value = '';
}

// Funciones de la calculadora
function appendToDisplay(value) {
    if (display.value === '0' && value !== '.') {
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = '';
    currentInput = '';
    operator = '';
    previousInput = '';
}

function clearEntry() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        // Reemplazar × por * para la evaluación
        let expression = display.value.replace(/×/g, '*');
        
        // Validar que la expresión no esté vacía
        if (expression === '') {
            return;
        }
        
        // Evaluar la expresión de forma segura
        let result = evaluateExpression(expression);
        
        // Mostrar el resultado
        display.value = result;
        
    } catch (error) {
        display.value = 'Error';
        setTimeout(() => {
            clearDisplay();
        }, 1500);
    }
}

// Función para evaluar expresiones de forma segura
function evaluateExpression(expression) {
    // Remover caracteres no permitidos
    expression = expression.replace(/[^0-9+\-*/.() ]/g, '');
    
    // Verificar que la expresión sea válida
    if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
        throw new Error('Expresión inválida');
    }
    
    // Evaluar usando Function constructor (más seguro que eval)
    return Function('"use strict"; return (' + expression + ')')();
}

// Soporte para teclado
function handleKeyboard(e) {
    // Solo funcionar si la calculadora está visible
    if (!calculatorScreen.classList.contains('active')) {
        return;
    }
    
    const key = e.key;
    
    // Números y operadores
    if (/[0-9+\-*/.()]/.test(key)) {
        e.preventDefault();
        if (key === '*') {
            appendToDisplay('×');
        } else {
            appendToDisplay(key);
        }
    }
    
    // Enter para calcular
    if (key === 'Enter') {
        e.preventDefault();
        calculate();
    }
    
    // Escape para limpiar
    if (key === 'Escape') {
        e.preventDefault();
        clearDisplay();
    }
    
    // Backspace para borrar último carácter
    if (key === 'Backspace') {
        e.preventDefault();
        deleteLast();
    }
}

// Función para formatear números grandes
function formatNumber(num) {
    if (num.toString().length > 10) {
        return num.toExponential(5);
    }
    return num;
}

