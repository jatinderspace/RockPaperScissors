document.addEventListener("DOMContentLoaded", () => {
    const choices = document.querySelectorAll(".choices button");
    const resultContainer = document.getElementById("result-container");
    const resultText = document.getElementById("result-text");
    const replayBtn = document.getElementById("replay");

    const options = ["rock", "paper", "scissors"];

    choices.forEach(button => {
        button.addEventListener("click", () => {
            const userChoice = button.getAttribute("data-choice");
            const computerChoice = options[Math.floor(Math.random() * options.length)];
            const result = getResult(userChoice, computerChoice);

            resultText.textContent = `You chose ${userChoice}, computer chose ${computerChoice}. ${result}`;
            resultContainer.style.display = "block";
            document.querySelector(".choices").style.display = "none";
        });
    });

    replayBtn.addEventListener("click", () => {
        resultContainer.style.display = "none";
        document.querySelector(".choices").style.display = "block";
    });

    function getResult(user, computer) {
        if (user === computer) return "It's a tie!";
        if (
            (user === "rock" && computer === "scissors") ||
            (user === "paper" && computer === "rock") ||
            (user === "scissors" && computer === "paper")
        ) {
            return "You win!";
        }
        return "You lose!";
    }
});
