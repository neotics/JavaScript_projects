document.getElementById('roll').addEventListener('click', function() {
    const dise = document.getElementById('dise').value
    const diceResult = document.getElementById('diceResult')
    const diceImages = document.getElementById('diceImages')
    let values = [];
    let images = [];
    
    for (let i = 0; i < dise; i++) {
        let value = Math.floor((Math.random() * 6) + 1)
        values.push(value)
        images.push(`<img src="dise_images/${value}.png" alt="Dice ${value}" width="150px" height="150px">`)
    }

    diceResult.textContent = `dice: ${values.join(', ')}`;
    diceImages.innerHTML = images.join('');
})