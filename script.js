var cont = 0; 

var musicas = [
    { trechos: ["musicas/musicaPalletTown.mp3"] },
    { trechos: ["musicas/newBarkTown.mp3"] },
    { trechos: ["musicas/littlerootTown.mp3"] }
];

var musicaAtual = 0; 
var audioAtual = null;

function buscarMusica() {
    var indiceMusicas = Math.floor(Math.random() * musicas.length);
    var musicasTemas = musicas[indiceMusicas].trechos[0];

    if (audioAtual != null) {
        audioAtual.pause();
        audioAtual.currentTime = 0; 
    }

    audioAtual = new Audio(musicasTemas);
    audioAtual.loop = true;

    audioAtual.play().catch(error => {
        console.log("Erro ao tentar tocar a música (pode ser o bloqueio de Autoplay):", error);
    });
}

function buscarPokemon() {
    var nomePokemon = document.getElementById('pokemon').value.toLowerCase().trim();
    var tela = document.getElementById('tela');

    var coresTipos = {
        normal: '#A8A878',
        fire: '#F08030',
        water: '#6890F0',
        grass: '#78C850',
        electric: '#F8D030',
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

    if (nomePokemon.length < 1) {
        nomePokemon = cont;
    }

    tela.innerHTML = `
        <div style="margin-top: 40%; text-align: center;">
            <p style="font-size: 1.2em; color: #3C5A99;">
                🔍<br><br>
                Procurando...
            </p>
        </div>
    `;

    fetch(`https://pokeapi.co/api/v2/pokemon/${nomePokemon}`)
        .then(function (respostaPromise) {
             if (!respostaPromise.ok) {
                throw new Error('Pokémon não encontrado!');
                // return response.json();
            }
            console.log(respostaPromise);
            respostaPromise.json().then(function (dados) {
                console.log(`Dados do Pokémon: `, dados);

                var tiposHTML = '';
                for (var i = 0; i < dados.types.length; i++) {
                    var nomeTipo = dados.types[i].type.name;
                    var corTipo = coresTipos[nomeTipo] || '#777';
                            
                    tiposHTML += 
                    `<span style="
                        background-color: ${corTipo};
                        color: white;
                        padding: 5px 12px;
                        border-radius: 15px;
                        margin: 0 3px;
                        font-weight: bold;
                        text-transform: uppercase;
                        font-size: 0.85em;">${nomeTipo} 
                    </span>`;
                }

                tela.innerHTML = `
                    <h2>${dados.name}</h2>
                    <div class="spritesContainer">
                        <img class="imgPokemon" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/${dados.id}.gif" alt="${dados.name}">
                        <img class="imgPokemon" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/back/${dados.id}.gif" alt="${dados.name}">
                    </div>
                    <div class="pokemonInfo">
                        <p><strong>ID:</strong> ${dados.id}</p>
                        <p><strong>Tipo:</strong> ${tiposHTML}</p>
                        <p><strong>Altura:</strong> ${dados.height / 10}m</p>
                        <p><strong>Peso:</strong> ${dados.weight / 10}kg</p>
                    </div>
                `;

                cont = dados.id;
                document.getElementById('pokemon').value = "";
                musicaClique();
            })
            .catch((error) => {
                console.log(error);
                tela.innerHTML = `<p> Pokemón não encontrado! </p>`;
            })
        })
        .catch (function (erro) {
            console.log(erro);
        })
}

function proximo() {
    cont = cont + 1;
    buscarPokemon();
}

function anterior() {
    cont = cont - 1;
    if (cont < 1) {
        cont = 0;
    }
    buscarPokemon();
}

function aleatorio() {
    cont = Math.floor(Math.random() * 1025) + 1;
    buscarPokemon();
}

function iniciarPokedex() {
    document.getElementById('bemVindo').style.display = 'none';
    document.getElementById('pokedexConteudo').style.display = 'flex';
    
    musicaClique();
    buscarMusica();
}

function musicaClique() {
    var som = new Audio("musicas/clickSound.mp3");
    som.play();
}