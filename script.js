const cells = document.querySelectorAll('.cell');
const resetButton = document.getElementById('reset');
const statusText = document.getElementById('game-status'); // ID fixed

let currentPlayer = 'X';
let board = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

const winConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Handle click on a cell
cells.forEach((cell, index) => {
    cell.addEventListener('click', () => {
        if (board[index] !== '' || !gameActive) return;

        board[index] = currentPlayer;
        cell.textContent = currentPlayer;
        cell.classList.add(currentPlayer.toLowerCase());

        if (checkWinner()) {
            statusText.textContent = `${currentPlayer} Wins! 🎉`;
            gameActive = false;
        } else if (!board.includes('')) {
            statusText.textContent = `It's a Draw 🤝`;
            gameActive = false;
        } else {
            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
            statusText.textContent = `${currentPlayer}'s Turn`;
        }
    });
});

// Check for winner
function checkWinner() {
    return winConditions.some(condition => {
        return condition.every(index => board[index] === currentPlayer);
    });
}

// Reset the game
resetButton.addEventListener('click', () => {
    board = ['', '', '', '', '', '', '', '', ''];
    cells.forEach(cell => {
        cell.textContent = '';
        cell.className = 'cell'; // reset color classes
    });
    currentPlayer = 'X';
    statusText.textContent = "X's Turn";
    gameActive = true;
});
