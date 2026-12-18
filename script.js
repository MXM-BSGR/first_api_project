let data;

function init() {
    renderCards();
}



async function getData() {
    data = await fetch("https://pokeapi.co/api/v2/pokemon/1");
    // console.log(await data.json());
    data = await data.json();
    // console.log(data);
    return data;

}

async function renderCards() {
    const CARD_WRAPPER_REF = document.getElementById("idSmallCardWrapper");

    data = getData();
    console.log(await data);
    // console.log(data.sprites.front_default);

    CARD_WRAPPER_REF.innerHTML = getSmallCardTemplate(1, data);
    getLengthOfDatabank(data);
}


function getLengthOfDatabank(data) {
    let dataLength = Object.keys(data).length;
    console.log(dataLength);
}
// getData();
// console.log(data);
function selectTypeImage() {

}

