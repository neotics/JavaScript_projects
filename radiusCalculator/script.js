const PI = 3.14159;
let radius;
let circumference;

document.getElementById('submit').onclick = function() {
    radius = document.getElementById('input').value;
    circumference = 2 * PI * radius;

    document.getElementById('result').textContent = `${circumference} cm`;
}