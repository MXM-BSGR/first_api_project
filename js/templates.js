// `${}`

const html = (strings, ...values) => String.raw({ raw: strings }, ...values);

function getSmallCardTemplate(pokemon) {
    return html`
            <div id='pokemonCard_${pokemon.id}' class="SmallCard" onclick="getMoreDetails(${pokemon.id})">
            <img class="SmallCardImage" src="${pokemon.image}" alt="">
            <div id='pokemonCard_${pokemon.id}_DATA' class="SmallCardData">
                <h3 id='smallPokemonCard_${pokemon.id}_Name' class="SmallCardName">#${pokemon.id} ${pokemon.name.toUpperCase()} </h3>
                <table id='smallpokemonCard_${pokemon.id}_Properties' class="SmallCardProperties">
                    <tr id='smallPokemonCard_${pokemon.id}_Info' class="SmallCardInfoRow">
                        <th id='smallPokemonCard_${pokemon.id}_Types' class="SmallCardTypeHeading">TYPE</th >

                    </tr >
                </table >
            </div >
        </div > `
}

function getTypeOfPokemonTemplate(pokemon, amount, index) {
    return html`
            <td id='smallPokemonCard_${index}_Type_${amount}' class="SmallCardTypeInfo">${pokemon.types[index].type.name}</td>
    `
}

// <!-- <div id='pokemonCard_${i}' class="SmallCardImage"></div> -->
