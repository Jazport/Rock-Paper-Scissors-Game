// Track the players score
let wins = 0;
let losses = 0;
let ties = 0;

function playGame() {
    // Get the user input and normalize it
    const userInput = document.getElementById("userInput").value.trim().toLowerCase();
    
    // Validate the user input
    if (userInput !== "rock" && userInput !== "paper" && userInput !== "scissors") {
        alert("Please enter rock, paper, or scissors.");
        return;
    }
    // Display users choice on the screen
    document.getElementById("userChoice").textContent = `You chose: ${userInput}`;

    // Computer randomly selects a choice
    const choices = ["rock", "paper", "scissors"];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    //Display computers choice
    document.getElementById("computerChoice").textContent = `Computer chose: ${computerChoice}`;

    let result = "";

    // Determine game outcome
    if (userInput === computerChoice) {
        result = "It's a tie!";
        ties++;
    } else if (
        (userInput === "rock" && computerChoice === "scissors") ||
        (userInput === "paper" && computerChoice === "rock") ||
        (userInput === "scissors" && computerChoice === "paper")
    ) {
        result = "You win!";
        wins++;
    } else {
        result = "Computer wins!";
        losses++;
    }

    // display popup window with the results
showPopup(result);

    // Update the scoreboard 
    document.getElementById("wins").textContent = wins;
    document.getElementById("losses").textContent = losses;
    document.getElementById("ties").textContent = ties;
}

// Reset score
function resetGame() {
    wins = 0;
    losses = 0;
    ties = 0;

    // update scoreboard display
    document.getElementById("wins").textContent = 0;
    document.getElementById("losses").textContent = 0;
    document.getElementById("ties").textContent = 0;

    // Clear previous results
    document.getElementById("userChoice").textContent = "";
    document.getElementById("computerChoice").textContent = "";
    document.getElementById("result").textContent = "";

    // Clear input box
    document.getElementById("userInput").value = "";
}

// Show popup and display the results meassage
function showPopup(message) {
    document.getElementById("popupMessage").textContent = message;
    document.getElementById("popup").style.display = "flex";
}

// Close the popup window
function closePopup() {
    document.getElementById("popup").style.display = "none";
}
