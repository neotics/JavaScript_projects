const degree = document.getElementById('degree');
const toCelcius = document.getElementById('celcius');
const toFahranheit = document.getElementById('fahranheit');
const result = document.getElementById('result');
let temp;

function convert() {
    if(toFahranheit.checked){
        temp = Number(degree.value)
        temp = temp * 9 / 5 + 32;
        result.textContent = temp.toFixed(1) + " *F"
    } else if(toCelcius.checked) {
        temp = Number(degree.value)
        temp = (temp - 32) * (5/9);
        result.textContent = temp.toFixed(1) + ' *C'
    } else {
        result.textContent = 'Invalid value'
    }
}

document.querySelector("button").addEventListener("click", convert)