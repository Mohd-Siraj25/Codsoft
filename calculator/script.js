
const display = document.getElementById('display'); 
const calculator = document.querySelector('.calculator');

calculator.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
        const buttonValue = e.target.textContent;

        if (buttonValue === '=') {
            try {
                const expression = display.value.replace(/x/g, '*');
                display.value = eval(expression);
            } catch (error) { 
                display.value = 'Error';
            }
        } else if (buttonValue === 'Ac') {
            display.value = '';
        } else if (buttonValue === 'De') { 
            display.value = display.value.slice(0, -1);
        } else {
            display.value += buttonValue;
        }
    }
});

