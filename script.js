document.addEventListener('DOMContentLoaded', function() {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.button');
    let currentInput = '';
    let lastResult = null;
    let operator = null;
    let resetDisplay = false;

    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const value = this.getAttribute('data-value');
            if (resetDisplay) {
                currentInput = '';
                resetDisplay = false;
            }
            currentInput += value;
            display.value = currentInput;
            if (value === '+' || value === '-' || value === '*' || value === '/') {
                if (lastResult !== null) {
                    currentInput = lastResult.toString();
                    display.value = currentInput + value;
                }};
            });
        });
    });