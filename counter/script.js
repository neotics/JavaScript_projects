let counter = document.getElementById('counter')
let decrease = document.getElementById('btn-decrease')
let reset = document.getElementById('btn-reset')
let increase = document.getElementById('btn-increase')
let n = 0;

decrease.onclick = function() {
    n--;
    counter.textContent = n;
}

reset.onclick = function() {
    n = 0;
    counter.textContent = n;
}

increase.onclick = function() {
    n++;
    counter.textContent = n;
}