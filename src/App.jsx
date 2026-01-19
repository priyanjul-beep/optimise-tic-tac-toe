import { useState } from "react";
import "./App.css";

function App() {
  const [size, setSize] = useState(3);
  const [board, setBoard] = useState([]);
  const [player, setPlayer] = useState("X");
  const [rows, setRows] = useState([]);
  const [cols, setCols] = useState([]);
  const [diag, setDiag] = useState(0);
  const [antiDiag, setAntiDiag] = useState(0);
  const [winner, setWinner] = useState(null);

  const startGame = () => {
    setBoard(Array(size).fill(null).map(() => Array(size).fill(null)));
    setRows(Array(size).fill(0));
    setCols(Array(size).fill(0));
    setDiag(0);
    setAntiDiag(0);
    setWinner(null);
    setPlayer("X");
  };

  const handleClick = (r, c) => {
    if (board[r][c] || winner) return;

    const val = player === "X" ? 1 : -1;

    const newBoard = board.map(row => [...row]);
    newBoard[r][c] = player;
    setBoard(newBoard);

    const newRows = [...rows];
    const newCols = [...cols];

    newRows[r] += val;
    newCols[c] += val;

    let newDiag = diag;
    let newAnti = antiDiag;

    if (r === c) newDiag += val;
    if (r + c === size - 1) newAnti += val;

    if (
      Math.abs(newRows[r]) === size ||
      Math.abs(newCols[c]) === size ||
      Math.abs(newDiag) === size ||
      Math.abs(newAnti) === size
    ) {
      setWinner(player);
    }

    setRows(newRows);
    setCols(newCols);
    setDiag(newDiag);
    setAntiDiag(newAnti);
    setPlayer(player === "X" ? "O" : "X");
  };

  return (
    <div className="app">
      <h1>Dynamic Tic Tac Toe</h1>

      <input
        type="number"
        min="3"
        value={size}
        onChange={(e) => setSize(+e.target.value)}
      />

      <button onClick={startGame}>Start Game</button>

      {winner && <h2> Winner: {winner}</h2>}

      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${size}, 60px)`
        }}
      >
        {board.flat().map((cell, i) => {
          const r = Math.floor(i / size);
          const c = i % size;
          return (
            <button
              key={i}
              className="cell"
              onClick={() => handleClick(r, c)}
            >
              {cell}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default App;
