const rockButton = document.getElementById('rock')
const paperButton = document.getElementById('paper')
const scissorsButton = document.getElementById('scissors')
const scoreCount = document.getElementById('score-count')
const resultMessage = document.getElementById('result-message')

let humanScore = 0
let computerScore = 0


function getComputerChoice() {
    let randomNumber = Math.floor(Math.random() * 3)
    switch (randomNumber) {
        case 0:
            return 'Rock'
        case 1:
            return 'Paper'
        case 2:
            return 'Scissors'
    }
}

function playRound(humanChoice, computerChoice) {
    if (humanScore >= 5 || computerScore >= 5) {
        humanScore = 0
        computerScore = 0
        scoreCount.textContent = `You ${humanScore} - ${computerScore} Computer`
    }

    if (humanChoice === computerChoice) {
        console.log("You draw!")
        resultMessage.textContent = `It's a draw! You both chose ${humanChoice}.`
    }
    else if (
        (humanChoice === 'Rock' && computerChoice === 'Paper') ||
        (humanChoice === 'Paper' && computerChoice === 'Scissors') ||
        (humanChoice === 'Scissors' && computerChoice === 'Rock')
    ) {
        computerScore++
        if (computerScore === 5) {
            resultMessage.textContent = `You lose :( Better luck next time. Make your choice to start a new game!`
        } else {
            resultMessage.textContent = `You lose! Computer chose ${computerChoice} and beats ${humanChoice}.`
        }
    }
    else {
        humanScore++
        if (humanScore === 5) {
            resultMessage.textContent = `You win! Congratulations! Make your choice to start a new game!`
        } else {
            resultMessage.textContent = `You win! Computer chose ${computerChoice} and loses to ${humanChoice}.`
        }
    }
}

rockButton.addEventListener('click', () => {
    playRound('Rock', getComputerChoice())
    scoreCount.textContent = `You ${humanScore} - ${computerScore} Computer`
})

paperButton.addEventListener('click', () => {
    playRound('Paper', getComputerChoice())
    scoreCount.textContent = `You ${humanScore} - ${computerScore} Computer`
})

scissorsButton.addEventListener('click', () => {
    playRound('Scissors', getComputerChoice())
    scoreCount.textContent = `You ${humanScore} - ${computerScore} Computer`
})