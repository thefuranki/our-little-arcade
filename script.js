import { Chess } from 'chess.js';

const game = new Chess();

document.addEventListener("DOMContentLoaded", function () {

    const chessboard = document.getElementById("chessboard");
    const colorSelection = document.getElementById("color-selection");

    const chooseWhiteButton = document.getElementById("choose-white");
    const chooseBlackButton = document.getElementById("choose-black");

    const blackPlayerCard = document.getElementById("black-player-card");
    const whitePlayerCard = document.getElementById("white-player-card");

    if (!chessboard || !colorSelection) {
        console.error("Required chess elements not found!");
        return;
    }

    let selectedSquare = null;
    let legalMoves = [];
    let userColor = null;

    // Game information
    const gameInfo = document.createElement("div");
    gameInfo.id = "game-info";

    const turnDisplay = document.createElement("h3");
    turnDisplay.id = "turn-display";

    const gameMessage = document.createElement("p");
    gameMessage.id = "game-message";

    // Victory celebration message
const victoryMessage = document.createElement("div");
victoryMessage.id = "victory-message";
victoryMessage.style.display = "none";



    // Move history panel
const moveHistory = document.createElement("div");
moveHistory.id = "move-history";

const moveHistoryTitle = document.createElement("h4");
moveHistoryTitle.textContent = "❄️ Our Moves";

const moveHistoryList = document.createElement("ol");
moveHistoryList.id = "move-history-list";

moveHistory.appendChild(moveHistoryTitle);
moveHistory.appendChild(moveHistoryList);


    const restartButton = document.createElement("button");
    restartButton.id = "restart-button";
    restartButton.textContent = "↻ Restart Game";
    const changeColorButton = document.createElement("button");
    changeColorButton.id = "change-color-button";
    changeColorButton.textContent = "♔ Change Colours";

    gameInfo.appendChild(turnDisplay);
    gameInfo.appendChild(gameMessage);
    gameInfo.appendChild(victoryMessage);
    gameInfo.appendChild(moveHistory);
    gameInfo.appendChild(restartButton);
    gameInfo.appendChild(changeColorButton);

    chessboard.parentNode.insertBefore(gameInfo, chessboard);

    // Hide the game until a colour is selected
    chessboard.style.display = "none";
    gameInfo.style.display = "none";
    blackPlayerCard.style.display = "none";
    whitePlayerCard.style.display = "none";

   // Start game with selected colour

   function startGame(color) {

    userColor = color;

    colorSelection.style.display = "none";

    // Welcome announcement
    const startMessage = document.createElement("div");
    startMessage.classList.add("game-start-message");
    startMessage.textContent = "❄️ The game begins! Good luck, you two! ❤️";

    gameInfo.parentNode.insertBefore(startMessage, gameInfo);

    // Assign player names
    if (userColor === "w") {

        whitePlayerCard.querySelector("h3").textContent = "You ❤️";
        whitePlayerCard.querySelector("p").textContent = "Playing with White ♙";

        blackPlayerCard.querySelector("h3").textContent = "Her ❤️";
        blackPlayerCard.querySelector("p").textContent = "Playing with Black ♟";

    } else {

        blackPlayerCard.querySelector("h3").textContent = "You ❤️";
        blackPlayerCard.querySelector("p").textContent = "Playing with Black ♟";

        whitePlayerCard.querySelector("h3").textContent = "Her ❤️";
        whitePlayerCard.querySelector("p").textContent = "Playing with White ♙";
    }

    // Begin countdown after welcome message
    setTimeout(function () {

        startMessage.remove();

        const countdown = document.createElement("div");
        countdown.classList.add("countdown-number");

        gameInfo.parentNode.insertBefore(countdown, gameInfo);

        const sequence = ["3", "2", "1", "Let's Play!"];

        let index = 0;

        function showNextNumber() {

            countdown.textContent = sequence[index];

            countdown.classList.remove("countdown-number", "countdown-finish");

            void countdown.offsetWidth;

            countdown.classList.add(
                index === 3 ? "countdown-finish" : "countdown-number"
            );

            index++;

            if (index < sequence.length) {
                setTimeout(showNextNumber, 850);
            } else {

                setTimeout(function () {

                    countdown.remove();

                    chessboard.style.display = "grid";
                    gameInfo.style.display = "block";

                    blackPlayerCard.style.display = "flex";
                    whitePlayerCard.style.display = "flex";

                    chessboard.classList.add("chess-reveal");
                    gameInfo.classList.add("chess-reveal");
                    blackPlayerCard.classList.add("chess-reveal");
                    whitePlayerCard.classList.add("chess-reveal");

                    drawBoard();

                }, 900);
            }
        }

        showNextNumber();

    }, 1800);
}

    // Colour selection buttons
    chooseWhiteButton.addEventListener("click", function () {
        startGame("w");
    });

    chooseBlackButton.addEventListener("click", function () {
        startGame("b");
    });
     
// Change colours during the game

changeColorButton.addEventListener("click", function () {

    game.reset();
    victoryMessage.style.display = "none";

    selectedSquare = null;
    legalMoves = [];

    colorSelection.style.display = "block";

    chessboard.style.display = "none";
    gameInfo.style.display = "none";

    whitePlayerCard.style.display = "none";
    blackPlayerCard.style.display = "none";

    userColor = null;
});

    // Draw the chessboard
    function drawBoard() {

        chessboard.innerHTML = "";

        const board = game.board();

        for (let row = 0; row < 8; row++) {

            for (let col = 0; col < 8; col++) {

                const square = document.createElement("div");

                square.classList.add("square");

                if ((row + col) % 2 === 0) {
                    square.classList.add("light-square");
                } else {
                    square.classList.add("dark-square");
                }

                const file = "abcdefgh"[col];
                const rank = 8 - row;
                const squareName = file + rank;

                square.dataset.square = squareName;

                const piece = board[row][col];

                if (piece) {

                    const image = document.createElement("img");

                    image.src = `pieces/${piece.color}${piece.type}.svg`;
                    image.alt = piece.color + " " + piece.type;
                    image.classList.add("chess-piece");

                    square.appendChild(image);
                }

                if (squareName === selectedSquare) {
                    square.classList.add("selected-square");
                }

                if (legalMoves.some(move => move.to === squareName)) {

                    square.classList.add("possible-move");

                    if (piece) {
                        square.classList.add("capture-move");
                    }
                }

                square.addEventListener("click", function () {
                    handleSquareClick(squareName);
                });

                chessboard.appendChild(square);
            }
        }
           // Update move history
function updateMoveHistory() {

    const history = game.history();

    moveHistoryList.innerHTML = "";

    for (let i = 0; i < history.length; i += 2) {

        const moveNumber = Math.floor(i / 2) + 1;

        const listItem = document.createElement("li");

        const whiteMove = history[i];
        const blackMove = history[i + 1] || "";

        listItem.textContent = `${moveNumber}. ${whiteMove}   ${blackMove}`;

        moveHistoryList.appendChild(listItem);
    }
}
        updateGameStatus();
        updateMoveHistory();
    }

    // Handle square clicks
    function handleSquareClick(squareName) {

        if (game.isGameOver()) {
            return;
        }

        const piece = game.get(squareName);

        if (!selectedSquare) {

            if (!piece || piece.color !== game.turn()) {
                return;
            }

            selectedSquare = squareName;

            legalMoves = game.moves({
                square: squareName,
                verbose: true
            });

            drawBoard();
            return;
        }

        if (piece && piece.color === game.turn()) {

            selectedSquare = squareName;

            legalMoves = game.moves({
                square: squareName,
                verbose: true
            });

            drawBoard();
            return;
        }

        const validMove = legalMoves.some(
            move => move.to === squareName
        );

        if (validMove) {

            try {

                let promotion = "q";

                const movingPiece = game.get(selectedSquare);

                if (
                    movingPiece &&
                    movingPiece.type === "p" &&
                    (squareName[1] === "1" || squareName[1] === "8")
                ) {

                    const choice = prompt(
                        "Your pawn can be promoted!\n\nChoose:\nQ = Queen\nR = Rook\nB = Bishop\nN = Knight",
                        "Q"
                    );

                    promotion = (choice || "Q").toLowerCase();

                    if (!["q", "r", "b", "n"].includes(promotion)) {
                        promotion = "q";
                    }
                }

                game.move({
                    from: selectedSquare,
                    to: squareName,
                    promotion: promotion
                });

            } catch (error) {
                console.error("Move error:", error);
            }
        }

        selectedSquare = null;
        legalMoves = [];

        drawBoard();
    }


   // Update game information
function updateGameStatus() {

    // Remove previous player's glow
    whitePlayerCard.classList.remove("active-player");
    blackPlayerCard.classList.remove("active-player");

    // Highlight the current player while the game is active
    if (!game.isGameOver()) {

        if (game.turn() === "w") {
            whitePlayerCard.classList.add("active-player");
        } else {
            blackPlayerCard.classList.add("active-player");
        }
    }

    if (game.isCheckmate()) {

    turnDisplay.textContent = "♟️ Checkmate!";

    const winner = game.turn() === userColor ? "Her" : "You";

    gameMessage.textContent = winner + " win! ❤️";

    victoryMessage.textContent =
        "🏆✨ " + winner + " is the Ice Champion! ✨🏆";

    victoryMessage.style.display = "block";

    return;
}

    if (game.isStalemate()) {

        turnDisplay.textContent = "It's a draw!";
        gameMessage.textContent = "Stalemate.";

        return;
    }

    if (game.isDraw()) {

        turnDisplay.textContent = "It's a draw!";
        gameMessage.textContent = "The game has ended in a draw.";

        return;
    }

    const isYourTurn = game.turn() === userColor;

    turnDisplay.textContent = isYourTurn
        ? "Your Turn ❤️"
        : "Her Turn ❤️";

    if (game.isCheck()) {
        gameMessage.textContent = "Check! ⚠️";
    } else {
        gameMessage.textContent = "Make your move ❤️";
    }
}
    
// Restart game
restartButton.addEventListener("click", function () {

    game.reset();
    victoryMessage.style.display = "none";
    selectedSquare = null;
    legalMoves = [];

    // Keep the selected colours and player assignments
    whitePlayerCard.style.display = "flex";
    blackPlayerCard.style.display = "flex";

    // Remove any previous animations
    chessboard.classList.remove("chess-reveal");

    drawBoard();

    console.log("Game restarted!");
});

});