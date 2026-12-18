// `${}`

const html = (strings, ...values) => String.raw({ raw: strings }, ...values);

function getSmallCardTemplate(i, data) {
    return html`
            <div id='pokemonCard_${i}' class="SmallCard">
            <img class="SmallCardImage" src="${data.sprites.front_default}" alt="">
            <!-- <div id='pokemonCard_${i}' class="SmallCardImage"></div> -->
            <div id='pokemonCard_${i}' class="SmallCardData">
                <h3 id='pokemonCard_${i}' class="SmallCardName">${data.name.toUpperCase()}</h3>
                <table id='pokemonCard_${i}' class="SmallCardProperties">
                    <tr id='pokemonCard_${i}' class="SmallCardInfoRow">
                        <th id='pokemonCard_${i}' class="SmallCardTypeHeading">TYPE</th >
        <td id='pokemonCard_${i}' class="SmallCardTypeInfo">${data.types[0].type.name}</td>
        <td id='pokemonCard_${i}' class="SmallCardTypeInfo">${data.types[1].type.name}</td>
                    </tr >
                </table >
            </div >
        </div > `
}