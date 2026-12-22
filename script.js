const CARD_WRAPPER_REF = document.getElementById("idSmallCardWrapper");

let allPokemonsRefs = JSON.parse(localStorage.getItem('allPokemonsRefs')) || [];
let filteredData = JSON.parse(localStorage.getItem('loadedPokemonData')) || [];

let loadedDetailedData = JSON.parse(localStorage.getItem('loadedDetailedData')) || [];
let offset = 0;
let isfiltered = false;
// bugtry = [];
// localStorage.setItem('allPokemonsRefs', JSON.stringify(bugtry));

// function test1() {
//     // let output = JSON.parse(localStorage.getItem('allPokemonsRefs'));
//     // if (!output || output.length === 0) {
//     //     console.log("ls ist leer")
//     // } else {
//     //     console.log("es ist was im ls");

//     // }
// }

function choosePath() {
    let localStorageRef = JSON.parse(localStorage.getItem('allPokemonsRefs'));
    if (allPokemonsRefs.length === 0 && !localStorageRef) {
        return true;
    } else {
        offset = allPokemonsRefs.length;
        return false;
    }
}

async function init() {
    if (choosePath()) {
        await loadPokemon(0);
        await getDataOfPokemon();
        renderCards();
    } else {
        renderCards();
    }
}

async function loadMore() {
    await loadPokemon(offset);
    await addNewLoadedPokemon(offset);
    addNewLoadedPokemonCards(offset)
    offset = allPokemonsRefs.length;
    // renderCards();
}

async function addNewLoadedPokemon(offset) {
    for (let amountOfLoadedPokemon = offset; amountOfLoadedPokemon < Object.keys(allPokemonsRefs).length; amountOfLoadedPokemon++) {
        const RESPONSE = await fetch(`https://pokeapi.co/api/v2/pokemon/${amountOfLoadedPokemon + 1}/`);
        // console.log(await data.json());
        DATA = await RESPONSE.json();
        filteredData.push({ "id": DATA.id, "name": DATA.name, "image": DATA.sprites.front_default, "types": DATA.types, "weight": DATA.weight, "height": DATA.height });
        // filteredData.push([DATA.id, DATA.name, DATA.sprites.front_default, DATA.types, DATA.weight, DATA.height, DATA.order]);
        // console.log(DATA.id, DATA.name, DATA.sprites.front_default, DATA.types, DATA.weight, DATA.height);
    }
    localStorage.setItem('loadedPokemonData', JSON.stringify(filteredData));
}

async function loadPokemon(offset, limit = 20) {
    const RESPONSE = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`);
    const REFS = await RESPONSE.json();

    allPokemonsRefs.push(...REFS.results);

    localStorage.setItem('allPokemonsRefs', JSON.stringify(allPokemonsRefs));

    return REFS.results;
}

async function getDataOfPokemon() {

    for (let amountOfLoadedPokemon = 0; amountOfLoadedPokemon < Object.keys(allPokemonsRefs).length; amountOfLoadedPokemon++) {
        const RESPONSE = await fetch(`https://pokeapi.co/api/v2/pokemon/${amountOfLoadedPokemon + 1}/`);
        // console.log(await data.json());
        DATA = await RESPONSE.json();
        filteredData.push({ "id": DATA.id, "name": DATA.name, "image": DATA.sprites.front_default, "types": DATA.types, "weight": DATA.weight, "height": DATA.height });
        // filteredData.push([DATA.id, DATA.name, DATA.sprites.front_default, DATA.types, DATA.weight, DATA.height, DATA.order]);
        // console.log(DATA.id, DATA.name, DATA.sprites.front_default, DATA.types, DATA.weight, DATA.height);
    }
    localStorage.setItem('loadedPokemonData', JSON.stringify(filteredData));

    // localStorage.setItem("loadedPokemonData", JSON.stringify(DATA.results))
    // return data;
}

function renderCards() {
    // const CARD_WRAPPER_REF = document.getElementById("idSmallCardWrapper");

    filteredData.forEach((element, index) => {
        CARD_WRAPPER_REF.innerHTML += getSmallCardTemplate(element);
        renderTypeInfo(element, index);


        // console.log(element);
    });
    offset = allPokemonsRefs.length;
    // data = getData();
    // console.log(await data);
    // console.log(data.sprites.front_default);


    // getLengthOfDatabank(data);
}

function renderSearchedPokemonOnly(element, index) {
    CARD_WRAPPER_REF.innerHTML += getSmallCardTemplate(element);
    renderTypeInfo(element, index);
}

function addNewLoadedPokemonCards(offset) {
    const CARD_WRAPPER_REF = document.getElementById("idSmallCardWrapper");

    for (let amountOfLoadedPokemon = offset; amountOfLoadedPokemon < Object.keys(filteredData).length; amountOfLoadedPokemon++) {
        CARD_WRAPPER_REF.innerHTML += getSmallCardTemplate(filteredData[amountOfLoadedPokemon]);
        renderTypeInfo(filteredData[amountOfLoadedPokemon], amountOfLoadedPokemon);
        // console.log(element);
    };
    offset = allPokemonsRefs.length;
}

// function renderTypeInfo(element, index) {
//     const TYPE_INFO_REF = document.getElementById(`smallPokemonCard_${element.id}_Types`);
//     let amount = 1;
//     let amountRef = filteredData[index].types.length
//     if (amountRef === 1) {
//         TYPE_INFO_REF.innerHTML += getTypeOfPokemonTemplate(element, amount, 0)
//     } else {
//         for (let i = 0; i < 2; i++) {
//             amount = 2;
//             TYPE_INFO_REF.innerHTML += getTypeOfPokemonTemplate(element, amount, i)
//             // renderCardBackground(element,amount, i);
//             // element[`pokemonCard_${id}`]
//             let currentCard = document.getElementById(`pokemonCard_${element.id}`);
//             console.log(currentCard);
//             currentCard.classList.add()
//         }
//     }
// }

function renderTypeInfo(element, index) {
    const TYPE_INFO_REF = document.getElementById(`smallPokemonCard_${element.id}_Types`);
    const currentCard = document.getElementById(`pokemonCard_${element.id}`);
    const cardImage = currentCard.querySelector('.SmallCardImage');
    const amountRef = filteredData[index].types.length;

    if (amountRef === 1) {
        const type1 = element.types[0].type.name;
        TYPE_INFO_REF.innerHTML += getTypeOfPokemonTemplate(element, 1, 0);

        currentCard.style.backgroundColor = `var(--type-${type1})`;
        cardImage.style.border = `0.35rem solid #F5C518`;
    } else {
        const type1 = element.types[0].type.name;
        const type2 = element.types[1].type.name;

        for (let i = 0; i < 2; i++) {
            TYPE_INFO_REF.innerHTML += getTypeOfPokemonTemplate(element, 2, i);
        }

        currentCard.style.backgroundImage = `linear-gradient(137deg, var(--type-${type1}) 45%, var(--type-${type2}) 55%)`;
        cardImage.style.border = `0.35rem solid #F5C518`;
        // cardImage.style.border = `0.35rem solid transparent`;
        // cardImage.style.background = `
        //     linear-gradient(#ffffff, #ffffff) padding-box,
        //     linear-gradient(137deg, var(--type-${type2}) 45%, var(--type-${type1}) 55%) border-box
        // `;
    }
}

// function createLocalStorageArray() {
//     localStorage.setItem("loadedPokemon", JSON.stringify(data))
// }
// function saveToLocalStorage() {
//     localStorage.setItem("loadedPokemon", JSON.stringify(data))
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


//#region SEARCH
const SEARCH_BAR_REF = document.getElementById("idSearchBar");

function searchPokemon() {
    let input = SEARCH_BAR_REF.value.trim().toLowerCase();
    // console.log(input);
    // console.log(input.length);

    if (input.length >= 3) {
        console.log("im lookin for matches");
        CARD_WRAPPER_REF.innerHTML = "";
        filteredData.forEach((element, index) => {
            if (element.name.toLowerCase().includes(input)) {
                // console.log(filteredData[index].name);
                renderSearchedPokemonOnly(element, index);
                isfiltered = true;
            };
        });
    } else if (isfiltered) {
        CARD_WRAPPER_REF.innerHTML = "";
        renderCards();
        isfiltered = false;
    }
    // else {
    //     CARD_WRAPPER_REF.innerHTML = "";
    //     init();
    //     // SEARCH_BAR_REF.placeholder = "type in at least 3 chars";
    //     // SEARCH_BAR_REF.classList.add("show-placeholder-4-a-Second");
    //     // document.getElementsByClassName("SearchBar:focus::placeholder").classList.remove
    //     return
    // }
}

//#endregion


// #region SMALLCARDS


//#endregion


//#region MORE INFO

async function getMoreDetails(id) {

    const RESPONSE = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}/`);
    DATA = await RESPONSE.json();
    console.log(DATA);
    for (let i = 0; i < DATA.stats.length; i++) {

        loadedDetailedData.push({

            [Object.keys(DATA.stats[i].stat)[0]]: DATA.stats[i].stat.name
        });
    }
    console.log(loadedDetailedData);
    // filteredData.push([DATA.id, DATA.name, DATA.sprites.front_default, DATA.types, DATA.weight, DATA.height, DATA.order]);
    // console.log(DATA.id, DATA.name, DATA.sprites.front_default, DATA.types, DATA.weight, DATA.height);

    localStorage.setItem('loadedDetailedData', JSON.stringify(loadedDetailedData));

}


//#endregion

