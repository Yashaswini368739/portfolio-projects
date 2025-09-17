let firstNumber = document.getElementById("firstNumber");
let input = document.getElementById("userInput").value;
let gameResult = document.getElementById("gameResult");
let secondNumber = document.getElementById("secondNumber");
let successMessage = "Congratulations! You got it right";
let tryMessage = "Please Try Again!";
let randomNumber1 = Math.ceil(Math.random() * 100);
let randomNumber2 = Math.ceil(Math.random() * 100);
firstNumber.textContent = randomNumber1;
secondNumber.textContent = randomNumber2;
function checkResult() {  
    let num1 = parseInt(firstNumber.textContent)
    let num2 = parseInt(secondNumber.textContent)
    let userAnswer = parseInt(document.getElementById("userInput").value);
    if (num1 + num2 === userAnswer) {
        gameResult.textContent = successMessage;
        gameResult.style.backgroundColor = "#028a0f";
    } else {
        gameResult.textContent = tryMessage;
        gameResult.style.backgroundColor = "#1e217c";
    }
}
function restartGame() {
    let randomNumber1 = Math.ceil(Math.random() * 100);
    let randomNumber2 = Math.ceil(Math.random() * 100);
    firstNumber.textContent = randomNumber1;
    secondNumber.textContent = randomNumber2;
    gameResult.textContent = "";
    document.getElementById("userInput").value = "";
}