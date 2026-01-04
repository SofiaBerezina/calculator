function appendToDisplay(buttonText) {
    const input = document.querySelector('input');
    input.value += buttonText;
}

function clearDisplay() {
    const input = document.querySelector('input');
    input.value = '';
}

function deleteLast() {
    const input = document.querySelector('input');
    input.value = input.value.slice(0, -1);
}

function calculateResult() {
    const input = document.querySelector('input');
    input.value = eval(input.value);
}