const regex = /rock|paper|scissors/ig;    //RegEx for user input validation

function getRandomInt() {
    return Math.floor(Math.random() * 3); // Returns random int from 0 to 2
}

function getComputerChoice() { //Returns computer's choice
    let choice = getRandomInt();
    switch (choice) {
        case 0: 
            return "rock";
        case 1: 
            return "paper";
        case 2: 
            return "scissors";
        default: 
            return "chud!!! nothing ever happens"; // Error message, just in case
    }
}

function getHumanChoice() { //Takes user input and turns it into a string we can work with, able to discern capitalization
    userInput = prompt("Rock, Paper or Scissors?", null);

    //console.log(`userInput: ${userInput}`); //Input sanity check
    let sanity = console.log(regex.test(userInput));
    switch (sanity) {
        case true:
            {
                console.log("getHumanChoice else misfire");        //This is going off on it's own every 2 rounds, why????
                return "Invalid choice! Please try again!";
            }
        case false:
            {
                console.log("Success");
                return userInput;
            }
    }
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    let winner = null;
    function playRound(humanChoice, computerChoice) {
        if (humanChoice.toLowerCase() === computerChoice.toLowerCase()) {
            console.log("It's a tie!");
            return 0;
        }
        else if (humanChoice.toLowerCase() === "rock") {
            switch (computerChoice.toLowerCase()) {
                case "scissors":
                    console.log("Rock beats scissors! You win!")
                    return 1;
                case "paper":
                    console.log("Paper beats rock! You lose!")
                    return 2;
                default:
                    return 0;
            }
        }
        else if (humanChoice.toLowerCase() === "paper") {
            switch (computerChoice.toLowerCase()) {
                case "rock":
                    console.log("Paper beats rock! You win!")
                    return 1;
                case "scissors":
                    console.log("Scissors beat paper! You lose!")
                    return 2;
                default:
                    return 0;
            }
        }
        else if (humanChoice.toLowerCase() === "scissors") {
            switch (computerChoice.toLowerCase()) {
                case "paper":
                    console.log("Scissors beats paper! You win!")
                    return 1;
                case "rock":
                    console.log("Rock beats scissors! You lose")
                    return 2;
                default:
                    return 0;
            }
        }
    }
    for (i = 0; i < 5; i++) {
        winner = playRound(getHumanChoice(), getComputerChoice());
        switch (winner) {
            case 1: humanScore++;
                    console.log(`Your Score: ${humanScore} - ${computerScore} :Opponent Score`);
                break;
            case 2: computerScore++;
                    console.log(`Your Score: ${humanScore} - ${computerScore} :Opponent Score`);
                break;
            case 0: console.log("Tie!");
                    console.log(`Your Score: ${humanScore} - ${computerScore} :Opponent Score`);
                break;
        }
    }
    if (humanScore > computerScore) {
        console.log("You win!");
        return 0;
    }
    else if (humanScore == computerScore) {
        console.log("You tied!");
        return 2;
    }
    else {
        console.log("You lost!");
        return 1;
    }
}

playGame();

