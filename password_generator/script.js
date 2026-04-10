const lowerCase = document.getElementById('lowerCase')
const upperCase = document.getElementById('upperCase')
const numbers = document.getElementById('numbers')
const symbols = document.getElementById('symbols')
const generate = document.getElementById('generate')
const result = document.getElementById('result')

let lowercaseChars = 'abcdefghijklmnopqrstuvwxyz'
let uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
let numberChars = '0123456789'
let symbolChars = '!@#$%^&*()_+=<>'


generate.addEventListener('click', function(e) {
    e.preventDefault()

    const length = Number(document.getElementById('length').value)
    let allowedChars = ''
    let password = ''

    allowedChars += lowerCase.checked ? lowercaseChars : ''
    allowedChars += upperCase.checked ? uppercaseChars : ''
    allowedChars += numbers.checked ? numberChars : ''
    allowedChars += symbols.checked ? symbolChars : ''

    if (allowedChars.length === 0){
        result.textContent = 'At least one character type must be selected'
        return
    }

    if (length <= 0) {
        result.textContent = 'Length must be greater than 0'
        return
    }

    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * allowedChars.length)
        password += allowedChars[randomIndex]
    }

    result.textContent = 'Here is password: ' + password
})