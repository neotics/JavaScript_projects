const scoreEls = document.querySelectorAll('.score');
const buttons = document.querySelectorAll('.btn');
const result = document.querySelector('.result-text');
const resetBtn = document.querySelector('.reset');

const variants = ['rock', 'paper', 'scissors'];

let humanScore = 0;
let pcScore = 0;

const winMap = {
  rock: 'scissors',
  paper: 'rock',
  scissors: 'paper'
};

function setResult(text, className) {
  result.textContent = text;
  result.classList.remove('result-win', 'result-lose', 'result-draw');
  result.classList.add(className);
}

buttons.forEach(btn => {
  btn.addEventListener('click', e => {
    const human = e.target.innerText.toLowerCase();
    const pc = variants[Math.floor(Math.random() * 3)];

    if (human === pc) {
      setResult('Draw', 'result-draw');
      return;
    }

    if (winMap[human] === pc) {
      humanScore++;
      scoreEls[0].textContent = humanScore;
      setResult('Win', 'result-win');
    } else {
      pcScore++;
      scoreEls[1].textContent = pcScore;
      setResult('Lose', 'result-lose');
    }
  });
});

resetBtn.addEventListener('click', () => {
  humanScore = 0;
  pcScore = 0;

  scoreEls[0].textContent = 0;
  scoreEls[1].textContent = 0;

  result.textContent = '';
  result.classList.remove('result-win', 'result-lose', 'result-draw');
});