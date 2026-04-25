const checkForSequence = (option1, option2, option3) => {
  if (option1 === null || option2 === null || option3 === null) {
    return false;
  }
  return option1 === option2 && option2 === option3;
};
export const checkForWinner = (board) => {
  // 0 1 2
  // 3 4 5
  // 6 7 8

  // rows
  for (let i = 0; i < 9; i += 3) {
    if (checkForSequence(board[i], board[i + 1], board[i + 2])) {
      console.log("ROW Winner");
      return [i, i + 1, i + 2];
    }
  }

  // columns
  for (let i = 0; i < 3; i += 1) {
    if (checkForSequence(board[i], board[i + 3], board[i + 6])) {
      console.log("COLUMN Winner");
      return [i, i + 3, i + 6];
    }
  }

  // diagonal 1
  if (checkForSequence(board[0], board[4], board[8])) {
    console.log("DIAGNOL winner");
    return [0, 4, 8];
  }

  // diagonal 2
  if (checkForSequence(board[2], board[4], board[6])) {
    console.log("DIAGNOL winner");
    return [2, 4, 6];
  }


  // check if the game has drawn
  // the game is over or there is no winner
  if(!board.includes(null)) {
    return "draw"
  }

  return false;
};

const getAvailableMoves = (board) =>
  board.reduce((moves, value, index) => {
    if (value === null) {
      moves.push(index);
    }
    return moves;
  }, []);

const minimax = (board, currentTurn, aiChoice, humanChoice, depth = 0) => {
  const outcome = checkForWinner(board);

  if (outcome === "draw") {
    return 0;
  }

  if (outcome) {
    const winnerChoice = board[outcome[0]];
    if (winnerChoice === aiChoice) {
      return 10 - depth;
    }
    if (winnerChoice === humanChoice) {
      return depth - 10;
    }
  }

  const availableMoves = getAvailableMoves(board);
  const isAiTurn = currentTurn === aiChoice;
  let bestScore = isAiTurn ? -Infinity : Infinity;

  for (const move of availableMoves) {
    const candidateBoard = [...board];
    candidateBoard[move] = currentTurn;
    const score = minimax(
      candidateBoard,
      currentTurn === "x" ? "o" : "x",
      aiChoice,
      humanChoice,
      depth + 1
    );

    if (isAiTurn) {
      bestScore = Math.max(bestScore, score);
    } else {
      bestScore = Math.min(bestScore, score);
    }
  }

  return bestScore;
};

export const getBestMove = (board, aiChoice) => {
  const humanChoice = aiChoice === "x" ? "o" : "x";
  let bestMove = null;
  let bestScore = -Infinity;

  for (const move of getAvailableMoves(board)) {
    const candidateBoard = [...board];
    candidateBoard[move] = aiChoice;
    const score = minimax(candidateBoard, humanChoice, aiChoice, humanChoice, 0);
    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }

  return bestMove;
};

const DIFFICULTY_LEVELS = ["easy", "medium", "hard"];

export const rollComputerDifficulty = () =>
  DIFFICULTY_LEVELS[Math.floor(Math.random() * DIFFICULTY_LEVELS.length)];

export const getComputerMove = (board, aiChoice, difficulty) => {
  const availableMoves = getAvailableMoves(board);
  if (availableMoves.length === 0) {
    return null;
  }

  if (difficulty === "easy") {
    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
  }

  if (difficulty === "medium" && Math.random() < 0.5) {
    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
  }

  return getBestMove(board, aiChoice);
};
