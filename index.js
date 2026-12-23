const fs = require("fs");
const readline = require("readline");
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
        strength = rollAdvantage20()
    } else if (situation === "disadvantage") {
        strength = rollDisadvantage20()
    } else {
        strength = rollDice20()
    }

    modele.player.stats.strength = strength
    return strength
}


function getAgility(situation) {
    let agility;

    if(situation === "advantage") {
        agility = rollAdvantage20()
    } else if (situation === "disadvantage") {
        agility = rollDisadvantage20()
    } else {
        agility = rollDice20()
    }

    modele.player.stats.agility = agility
    return agility
}

const capacities = ["return by death", "regeneration"]

function getCapacity() {
    const index = rollDice(capacities.length) - 1;
    modele.player.capacity = capacities[index]
    return modele.player.capacity  
}


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})


function askName(){
    rl.question("Quelle est votre nom Classe D ? ", (reponse) => {
        const name = reponse.trim();

        if (name === "") {
            console.log("Entrer un nom :")
            askName()
            return
        }

        modele.player.name = name
        askGender()
    })
    
}

function askGender(){
    rl.question("Votre genre ? (homme/femme/autre) ", (reponse) => {
        const gender = reponse.trim().toLowerCase();
        const choices = ["homme", "femme", "autre"];

        if (!choices.includes(gender)) {
            console.log("Réponse invalide, choisissez parmi : homme, femme, autre. ")
            askGender()
            return
        }

        modele.player.gender = gender
        console.log(`Avance, ${modele.player.name} !`)
        rl.close()

        getStrength();
        getAgility();
        getCapacity();
        console.log(modele.player)
    })
    
}

askName()

function addObject(item) {
    if (modele.player.inventory.objects.includes(item)) {
        console.log(`Tu as déjà : $[item]`)
        return
    }

    modele.player.inventory.objects.push(item);
    console.log(`Objet obtenu : $[item]`)
}

function removeObeject(item) {
    const index = modele.player.inventory.objects.indexOf(item);
    if (index === -1) {
        console.log(`Tu n'as pas : ${item}`);
        return;
    }

    modele.player.inventory.objects.splice(index, 1);
    console.log(`Objet retiré : ${item}`);
}


function hasObject(item) {
    return modele.player.inventory.objects.includes(item)
}