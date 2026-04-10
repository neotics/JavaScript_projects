const button = document.getElementById('generate');
const label = document.getElementById('label');
let randomNum;

button.onclick = function() {
    randomNum = Math.floor(Math.random() * 100) + 1;
    label.textContent = randomNum;
}