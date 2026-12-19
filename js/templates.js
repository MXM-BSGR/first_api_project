// `${}`

const html = (strings, ...values) => String.raw({ raw: strings }, ...values);

function getSmallCardTemplate(pokemon) {
    return html`
            <div id='pokemonCard_${pokemon.id}' class="SmallCard">
            <img class="SmallCardImage" src="${pokemon.image}" alt="">
            <div id='pokemonCard_${pokemon.id}' class="SmallCardData">
                <h3 id='pokemonCard_${pokemon.id}' class="SmallCardName">${pokemon.name} #${pokemon.id}</h3>
                <table id='pokemonCard_${pokemon.id}' class="SmallCardProperties">
                    <tr id='pokemonCard_${pokemon.id}' class="SmallCardInfoRow">
                        <th id='pokemonCard_${pokemon.id}' class="SmallCardTypeHeading">TYPE</th >

                    </tr >
                </table >
            </div >
        </div > `
}

// <!-- <div id='pokemonCard_${i}' class="SmallCardImage"></div> -->
// <td id='pokemonCard_${i}' class="SmallCardTypeInfo">${data.types[0].type.name}</td>
// <td id='pokemonCard_${i}' class="SmallCardTypeInfo">${data.types[1].type.name}</td>