const fs = require("fs");
const modele = JSON.parse(fs.readFileSync("adventure.json", "utf8"));

modele.player.name.strength =  1 + Math.floor(Math.random()*max);
modele.player.name.agility =  1 + Math.floor(Math.random()*max);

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