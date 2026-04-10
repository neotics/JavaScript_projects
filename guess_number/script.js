const minNum = 1;
const maxNum = 100;
const answer = Math.floor(Math.random() * (maxNum - minNum + 1) + minNum);

let attemps = 0;
let guess;
let running = true;

while(running){
    guess = window.prompt(`Write a number between ${minNum} - ${maxNum}`);
    guess = Number(guess);

    if (isNaN(guess)) {
        window.alert('Please write a valid number!');
    } else if (guess < minNum || guess > maxNum) {
        window.alert('Please write a valid number!');
    } else {
        attemps++;
        if (guess < answer) {
            window.alert('TOO LOW! PLEASE TRY AGAIN.');
        } else if (guess > answer) {
            window.alert('TOO HIGH! PLEASE TRY AGAIN.');
        } else {
            window.alert(`Correcto!!! The number was ${answer}. It took you ${attemps} attemps.`);
            running = false;
        }
    }

}