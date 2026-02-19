

function rollDice(){

    const numOfDice = document.getElementById("numOfDice").value;
    const diceResult = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");
    const values = [];
    const images = [];
    const average = document.getElementById("average");

    for(let i = 0; i < numOfDice; i++){
        const value = Math.floor(Math.random() * 6) + 1;
        values.push(value);
        images.push(`<image src=".dice/d${value}a.png" alt="Dice: ${value}">`);
    }
    const averageValue = values.reduce((sum, value) => sum + value, 0) / values.length;
    diceResult.textContent = `dice: ${values.join(', ')}`;
    diceImages.innerHTML = images.join(' ');
    
    average.textContent = `Your average is: ${averageValue.toFixed(2)}`;
}
