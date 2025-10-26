const numbers = [1];
const numbersDisplay = document.getElementById('numbers');
const toggleButton = document.getElementById('toggleButton');

let intervalId = null;
let isChanging = true;

function changeNumbers() {
    for (let i = 0; i < numbers.length; i++) {
        numbers[i] = Math.floor(Math.random() * 100);
    }
    displayNumbers();
}

function displayNumbers() {
    numbersDisplay.textContent = numbers.join(', ');
}

function toggleChanging() {
    if (isChanging) {
        clearInterval(intervalId);
        toggleButton.textContent = 'Start';
        numbers = (odd) ? [1, 3, 5, 7, 9] : [0, 2, 4, 6, 8];
        document.body.style.backgroundColor = (isChanging) ? 'lightblue' : 'lightgreen';
    } else {
        intervalId = setInterval(changeNumbers, 1000);
        toggleButton.textContent = 'Stop';
        numbers = (odd) ? [1, 3, 5, 7, 9] : [0, 2, 4, 6, 8];
        document.body.style.backgroundColor = (isChanging) ? 'lightgreen' : 'lightblue';
      
    }
    isChanging = !isChanging;
} 

displayNumbers();
intervalId = setInterval(changeNumbers, 1000);
toggleButton.addEventListener('click', toggleChanging);