const gameBoard = (() => {
    const board = ['', '', '', '', '', '', '', '', ''];
    return {board}
})();

// Factory Function: Creates players
const player = (name, symbol) => {
    return {name,symbol}
}

const player1 = player('Player 1' 'X');
const player2 = player('Player 2' 'O');

// Plays Game and Checks Winner
const playGame = (() => {
    const {board} = gameBoard;

    let symbol = '';
    let winningPlayer = '';

    // Push player's marker to the corrosponding box position in the arry when click spotted
    const markSpot = (e) => {
        console.log("start symbol:", symbol);
        const targetArrayIndex = board[`${e.target.id}`]; console.log(e.target); // Sets board to corrosponding array index
        if (symbol === '') {
            symbol = player1.symbol; console.log(symbol);
            if (targetArrayIndex === '') {board.splice(`${e.target.id}`,1, symbol)}; console.log(board);
        }else if (symbol === player1.symbol) {
            symbol = player2.symbol; console.log(symbol);
            winningPlayer = player2.name;
            if (targetArrayIndex === '') {board.splice(`${e.target.id}`,1, symbol)}; console.log(board);
        } else if (symbol === player2.symbol) {
            symbol = player1.symbol; console.log(symbol);
            winningPlayer = player1.name;
            if (targetArrayIndex === '') {board.splice(`${e.target.id}`,1, symbol)}; console.log(board);
        }
        const {renderMoves} = renderAndRest;
        renderMoves();
        checkWinner();
    }

    function checkWinner() {}
})();

// Renders move & Reset button functionality