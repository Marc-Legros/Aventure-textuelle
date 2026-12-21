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


function getStrength(situation) {
    let strength;

    if(situation === "advantage") {
        strength = rollAdvantage20
    } else if (situation === "disadvantage") {
        strength = rollDisadvantage20
    } else {
        strength = rollDice20
    }

    modele.player.stats.strength = strength
    return strength
}

getStrength()
getStrength("advantage")
getStrength("disadvantage")


function getAgility(situation) {
    let agility;

    if(situation === "advantage") {
        agility = rollAdvantage20
    } else if (situation === "disadvantage") {
        agility = rollDisadvantage20
    } else {
        agility = rollDice20
    }

    modele.player.stats.agility = agility
    return agility
}

getAgility()
getAgility("advantage")
getAgility("disadvantage")


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})


function askName(){
    rl.question("Quelle est votre nom Classe D ?", (reponse) => {
        const name = reponse.trim();

        if (name === "") {
            console.log("Entrer un nom :")
            askName()
            return
        }

        adventure.player.name = name
        console.log(`Avance, ${name} !`)
        rl.close()
    })
}

askName()


const capacities = ["return by death", "regeneration"]

function getCapacity() {
    const index = rollDice(capacities.length) - 1;
    modele.player.capacity = capacities[index]
    return modele.player.capacity  
}

getCapacity()
console.log(modele.player.capacity)