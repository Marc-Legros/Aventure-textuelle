const fs = require("fs");
const modele = JSON.parse(fs.readFileSync("adventure.json", "utf8"));

function rollDice(max) {
    return 1 + Math.floor(Math.random()*max);
}


function rollAdvantage(max) {
    const a = rollDice(max)
    const b = rollDice(max)
    return Math.max(a,b)
}

function rollDisadvantage(max) {
    const a = rollDice(max)
    const b = rollDice(max)
    return Math.min(a,b)
}

const rollDice20 = () => rollDice(20);
const rollAdvantage20 = () => rollAdvantage(20);
const rollDisadvantage20 = () => rollDisadvantage(20);