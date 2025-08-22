document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('pokemon-input');
    const searchBtn = document.getElementById('search-btn');
    const pokemonCard = document.getElementById('pokemon-card');
    const loading = document.getElementById('loading');
    const error = document.getElementById('error');
    const errorText = document.getElementById('error-text');
    
    // Elementos de la tarjeta
    const pokemonId = document.getElementById('pokemon-id');
    const pokemonName = document.getElementById('pokemon-name');
    const pokemonImg = document.getElementById('pokemon-img');
    const type1 = document.getElementById('type-1');
    const type2 = document.getElementById('type-2');
    const pokemonWeight = document.getElementById('pokemon-weight');
    const pokemonHeight = document.getElementById('pokemon-height');
    
    // Mapeo de tipos a colores
    const typeColors = {
        normal: '#A8A878',
        fire: '#F08030',
        water: '#6890F0',
        electric: '#F8D030',
        grass: '#78C850',
        ice: '#98D8D8',
        fighting: '#C03028',
        poison: '#A040A0',
        ground: '#E0C068',
        flying: '#A890F0',
        psychic: '#F85888',
        bug: '#A8B820',
        rock: '#B8A038',
        ghost: '#705898',
        dragon: '#7038F8',
        dark: '#705848',
        steel: '#B8B8D0',
        fairy: '#EE99AC'
    };
    
    // Función para buscar Pokémon
    async function searchPokemon() {
        const query = searchInput.value.trim().toLowerCase();
        
        if (!query) {
            showError('Por favor, ingresa el nombre o ID de un Pokémon');
            return;
        }
        
        // Mostrar loading y ocultar errores
        loading.style.display = 'block';
        error.style.display = 'none';
        pokemonCard.style.display = 'none';
        
        try {
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query}`);
            
            if (!response.ok) {
                throw new Error('Pokémon no encontrado');
            }
            
            const data = await response.json();
            displayPokemon(data);
        } catch (err) {
            showError(err.message);
        } finally {
            loading.style.display = 'none';
        }
    }
    
    // Función para mostrar los datos del Pokémon
    function displayPokemon(pokemon) {
        // ID con ceros a la izquierda
        pokemonId.textContent = pokemon.id.toString().padStart(3, '0');
        
        // Nombre
        pokemonName.textContent = pokemon.name;
        
        // Imagen
        pokemonImg.src =  pokemon.sprites.other.showdown.front_default ||
                          pokemon.sprites.other['official-artwork'].front_default || 
                          pokemon.sprites.front_default;
        pokemonImg.alt = pokemon.name;
        
        // Tipos
        const types = pokemon.types.map(typeInfo => typeInfo.type.name);
        
        type1.textContent = types[0];
        type1.style.background = typeColors[types[0]] || '#777';
        
        if (types[1]) {
            type2.textContent = types[1];
            type2.style.background = typeColors[types[1]] || '#777';
            type2.style.display = 'block';
        } else {
            type2.style.display = 'none';
        }
        
        // Peso y altura
        pokemonWeight.textContent = (pokemon.weight / 10).toFixed(1);
        pokemonHeight.textContent = (pokemon.height / 10).toFixed(1);
        
        // Mostrar la tarjeta
        pokemonCard.style.display = 'block';
    }
    
    // Función para mostrar errores
    function showError(message) {
        errorText.textContent = message;
        error.style.display = 'block';
    }
    
    // Event listeners
    searchBtn.addEventListener('click', searchPokemon);
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchPokemon();
        }
    });
    
    // Ejemplo inicial
    searchInput.value = 'charizard';
    setTimeout(searchPokemon, 1000);
});