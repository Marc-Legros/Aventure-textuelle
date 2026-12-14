const playerLoad = JSON.stringify({
    name: name_seleted
})

function rollDice(max) {
    return 1 + Math.floor(Math.random()*max);
}

//const rollDice20 = () => rollDice(20);