const numberOneInput = document.getElementById('number-one');
const numberTwoInput = document.getElementById('number-two');
const resultOutput = document.getElementById('result');
const messageOutput = document.getElementById('message');
const operationButtons = document.querySelectorAll('.operation');
const resetButton = document.getElementById('reset');

function showMessage(text, isSuccess = false) {
  messageOutput.textContent = text;
  messageOutput.classList.toggle('success', isSuccess);
}

function readNumbers() {
  const firstValue = numberOneInput.value.trim();
  const secondValue = numberTwoInput.value.trim();

  if (firstValue === '' || secondValue === '') {
    showMessage('Please enter both numbers.');
    numberOneInput.focus();
    return null;
  }

  return [Number(firstValue), Number(secondValue)];
}

function formatResult(value) {
  if (!Number.isFinite(value)) {
    return 'Undefined';
  }

  return Number.isInteger(value)
    ? value.toLocaleString('en-US')
    : Number(value.toPrecision(12)).toLocaleString('en-US', {
        maximumFractionDigits: 12
      });
}

operationButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const numbers = readNumbers();
    if (!numbers) {
      resultOutput.textContent = '—';
      return;
    }

    const [firstNumber, secondNumber] = numbers;
    const operation = button.dataset.operation;

    operationButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');

    if (operation === 'divide' && secondNumber === 0) {
      resultOutput.textContent = '—';
      showMessage('Division by zero is not allowed.');
      return;
    }

    let result;
    switch (operation) {
      case 'add':
        result = firstNumber + secondNumber;
        break;
      case 'subtract':
        result = firstNumber - secondNumber;
        break;
      case 'multiply':
        result = firstNumber * secondNumber;
        break;
      case 'divide':
        result = firstNumber / secondNumber;
        break;
      default:
        return;
    }

    resultOutput.textContent = formatResult(result);
    showMessage('Calculation completed successfully.', true);
  });
});

resetButton.addEventListener('click', () => {
  numberOneInput.value = '';
  numberTwoInput.value = '';
  resultOutput.textContent = '—';
  showMessage('');
  operationButtons.forEach((item) => item.classList.remove('active'));
  numberOneInput.focus();
});
