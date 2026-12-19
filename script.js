

// 1. Beim Start einmalig aus dem localStorage laden (oder leeres Array)
let allPokemonsRefs = JSON.parse(localStorage.getItem('allPokemon')) || [];
let filteredData = JSON.parse(localStorage.getItem('loadedPokemonData')) || [];

function choosePath() {
    if (allPokemonsRefs == []) {
        loadPokemon(0);
    } else {

    }
}

async function loadPokemon(offset, limit = 20) {
    const RESPONSE = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`);
    const REFS = await RESPONSE.json();

    // 2. Neu geladene Pokémon ins bestehende Array pushen
    // (Der Spread-Operator ... hängt alle Elemente einzeln an, statt ein Array im Array zu erzeugen)
    allPokemonsRefs.push(...REFS.results);

    // 3. Das komplette, erweiterte Array wieder im localStorage speichern
    localStorage.setItem('allPokemonsRefs', JSON.stringify(allPokemonsRefs));

    return REFS.results;
}

async function getDataOfPokemon(id) {
    const RESPONSE = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}/`);
    // console.log(await data.json());
    DATA = await RESPONSE.json();
    filteredData.push({ "id": DATA.id, "name": DATA.name, "image": DATA.sprites.front_default, "type": DATA.types, "weight": DATA.weight, "height": DATA.height });
    // filteredData.push([DATA.id, DATA.name, DATA.sprites.front_default, DATA.types, DATA.weight, DATA.height, DATA.order]);
    // console.log(DATA.id, DATA.name, DATA.sprites.front_default, DATA.types, DATA.weight, DATA.height);
    localStorage.setItem('loadedPokemonData', JSON.stringify(filteredData));

    // localStorage.setItem("loadedPokemonData", JSON.stringify(DATA.results))
    // return data;
}

async function renderCards() {
    const CARD_WRAPPER_REF = document.getElementById("idSmallCardWrapper");
    filteredData.forEach(element => {
        CARD_WRAPPER_REF.innerHTML += getSmallCardTemplate(element);
        // console.log(element);
    });
    // data = getData();
    // console.log(await data);
    // console.log(data.sprites.front_default);


    // getLengthOfDatabank(data);
}

// function createLocalStorageArray() {
//     localStorage.setItem("loadedPokemon", JSON.stringify(data))
// }
// function saveToLocalStorage() {
//     localStorage.setItem("loadedPokemon", JSON.stringify(data))
// }

// function init() {
//     renderCards();
// }

// async function loadStepByStep(startID, amount) {
//     // let startID = 0;
//     // let amount = 20;
//     data = await fetch(`https://pokeapi.co/api/v2/pokemon/?offset=${startID}&limit=${amount}`);
//     // console.log(await data.json());
//     data = await data.json();
//     console.log(data);

//     startID += 20;
//     amount += 20;
//     // console.log(data);
//     localStorage.setItem("loadedPokemon", JSON.stringify(data.results))
//     return data;
// }



// async function getData() {
//     data = await fetch("https://pokeapi.co/api/v2/pokemon/");
//     // console.log(await data.json());
//     data = await data.json();
//     // console.log(data);
//     return data;

// }

// async function renderCards() {
//     const CARD_WRAPPER_REF = document.getElementById("idSmallCardWrapper");

//     data = getData();
//     console.log(await data);
//     // console.log(data.sprites.front_default);

//     CARD_WRAPPER_REF.innerHTML = getSmallCardTemplate(1, data);
//     getLengthOfDatabank(data);
// }


// function getLengthOfDatabank(data) {
//     let dataLength = Object.keys(data).length;
//     console.log(dataLength);
// }
// // getData();
// // console.log(data);
// function selectTypeImage() {

// }

