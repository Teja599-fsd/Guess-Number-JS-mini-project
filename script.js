let gameResult = document.getElementById("gameResult");
let userInput = document.getElementById("userInput");
let randomValue = Math.ceil(Math.random() * 100);


function checkGuess() {
    let userInputValue = parseInt(userInput.value);
    if (userInputValue === randomValue) {
        gameResult.textContent = "Congratulations You have Guessed";
        gameResult.style.color = "green";

    } else if (userInputValue > randomValue) {
        gameResult.textContent = "Too High, Try Again!";
        gameResult.style.color = "white";

    } else if (userInputValue < randomValue) {
        gameResult.textContent = "Too Small, Try Again!";
        gameResult.style.color = "white";

    } else {
        gameResult.textContent = "Provide a Valid User Input!";
        gameResult.style.color = "red";
    }

}