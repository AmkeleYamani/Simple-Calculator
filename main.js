function appendToDisplay(char) {
    const d = document.getElementById('display');
    d.value = (d.value || '') + char;
}

function clearDisplay() {
    document.getElementById('display').value = '';
}

function calculate() {
    const d = document.getElementById('display');
    try {
        // simple eval — ok for local demo but not for untrusted input
        const result = Function('"use strict";return (' + (d.value || '0') + ')')();
        d.value = String(result);
    } catch (e) {
        d.value = 'Error';
        setTimeout(() => (d.value = ''), 1000);
    }
}

function backspace() {
    const d = document.getElementById('display');
    d.value = d.value.slice(0, -1);
}

function calculateScientific(func) {
    const d = document.getElementById('display');
    let value = parseFloat(d.value);
    if (isNaN(value)) {
        d.value = 'Error';
        setTimeout(() => (d.value = ''), 1000);
        return;
    }
    let result;
    switch (func) {
        case 'sqrt':
            result = Math.sqrt(value);
            break;
        case 'exp':
            d.value += '**'; // let user enter exponent
            return;
        default:
            result = value;
    }
    d.value = String(result);
}