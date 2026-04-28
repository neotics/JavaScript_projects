async function fetchData() {
    try {
        const pokemonName = document.getElementById('pokemonName').value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
        
        if(!response.ok) {
            throw new Error("Could not fetch");
        }

        const data = await response.json();
        const pokemonImage = document.getElementById('pokemonImage');
        const pokemonSprites = data.sprites.front_default
        pokemonImage.src = pokemonSprites   
        pokemonImage.style.display = 'block'

    } catch (error) {
        console.error(error)
    }
}

const fetchButton = document.getElementById('fetchBtn');
fetchButton.addEventListener('click',fetchData);
