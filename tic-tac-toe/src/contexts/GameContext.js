import { createContext, useEffect, useReducer } from "react";
// import { genConfig } from "react-nice-avatar";
import { rollComputerDifficulty } from "../utils/GameUtils";

export const GameContext = createContext({});

const initialGameState = {
  board: [null, null, null, null, null, null, null, null, null],
  player1: {
    choice: "x",
    name: "Player1",
    score: 0,
    color: "#8437f9",
    // avatarConfig: genConfig(),
  },
  player2: {
    choice: "o",
    name: "Player2",
    score: 0,
    color: "#f9c811",
    isComputer: false,
    // avatarConfig: genConfig(),
  },
  mode: "pvp",
  turn: "x",
  turnTimer: 10,
  roundWinner: "",
  winningCombo: [],
  computerDifficulty: rollComputerDifficulty(),
};

const toggleChoice = (choice) => (choice === "x" ? "o" : "x");

const gameReducer = (state, action) => {
  switch (action.type) {
    case "MAKE_MOVE": {
      if (state.winningCombo.length > 0) {
        return state;
      }

      if (state.board[action.payload] !== null) {
        return state;
      }

      const updatedBoard = [...state.board];
      updatedBoard[action.payload] = state.turn;

      return {
        ...state,
        board: updatedBoard,
        turn: state.turn === "x" ? "o" : "x",
        turnTimer: 10,
      };
    }

    case "TICK_TIMER":
      if (state.winningCombo.length > 0) {
        return state;
      }

      if (state.turnTimer <= 1) {
        return {
          ...state,
          turn: state.turn === "x" ? "o" : "x",
          turnTimer: 10,
        };
      }

      return {
        ...state,
        turnTimer: state.turnTimer - 1,
      };

    case "RESET_BOARD":
      return {
        ...state,
        board: [null, null, null, null, null, null, null, null, null],
        turn: "x",
        turnTimer: 10,
        winningCombo: [],
        roundWinner: "",
        computerDifficulty:
          state.mode === "pvc"
            ? rollComputerDifficulty()
            : state.computerDifficulty,
      };

    case "RESTART_GAME":
      return {
        board: [null, null, null, null, null, null, null, null, null],
        player1: {
          ...initialGameState.player1,
        },
        player2: {
          ...initialGameState.player2,
          name: state.mode === "pvc" ? "Computer" : "Player2",
          isComputer: state.mode === "pvc",
        },
        mode: state.mode,
        turn: "x",
        turnTimer: 10,
        roundWinner: "",
        winningCombo: [],
        computerDifficulty:
          state.mode === "pvc"
            ? rollComputerDifficulty()
            : state.computerDifficulty,
      };

    case "ROUND_COMPLETE": {
      if (state.winningCombo.length > 0) {
        return state;
      }

      const result = action.payload;
      const isDraw = result === "draw";
      const winnerChoice =
        !isDraw && Array.isArray(result) ? state.board[result[0]] : null;
      const isPlayer1Winner = winnerChoice === state.player1.choice;
      const isPlayer2Winner = winnerChoice === state.player2.choice;

      return {
        ...state,
        player1: {
          ...state.player1,
          score: state.player1.score + (isPlayer1Winner ? 1 : 0),
          choice: toggleChoice(state.player1.choice),
        },
        player2: {
          ...state.player2,
          score: state.player2.score + (isPlayer2Winner ? 1 : 0),
          choice: toggleChoice(state.player2.choice),
        },
        roundWinner: isPlayer1Winner
          ? state.player1
          : isPlayer2Winner
          ? state.player2
          : "",
        winningCombo: isDraw ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : result,
        turn: "x",
        turnTimer: 10,
      };
    }

    case "SET_PLAYER_NAMES":
      return {
        ...state,
        player1: {
          ...state.player1,
          name: action.payload.name1,
        },
        player2: {
          ...state.player2,
          name: state.mode === "pvc" ? "Computer" : action.payload.name2,
        },
      };

    case "SET_GAME_MODE":
      return {
        ...state,
        mode: action.payload,
        player2: {
          ...state.player2,
          isComputer: action.payload === "pvc",
          name: action.payload === "pvc" ? "Computer" : state.player2.name,
        },
        computerDifficulty:
          action.payload === "pvc"
            ? rollComputerDifficulty()
            : state.computerDifficulty,
      };

    default:
      return state;
  }
};

export const GameContextProvider = (props) => {
  const [game, dispatch] = useReducer(gameReducer, initialGameState);

  useEffect(() => {
    if (game.winningCombo.length > 0) {
      return undefined;
    }

    const timer = setInterval(() => {
      dispatch({ type: "TICK_TIMER" });
    }, 1000);

    return () => clearInterval(timer);
  }, [game.turn, game.winningCombo]);

  const updateBoard = (index) => {
    dispatch({ type: "MAKE_MOVE", payload: index });
  };

  const resetBoard = () => {
    dispatch({ type: "RESET_BOARD" });
  };

  const restartGame = () => {
    dispatch({ type: "RESTART_GAME" });
  };

  const roundComplete = (result) => {
    dispatch({ type: "ROUND_COMPLETE", payload: result });
  };

  const setPlayerNames = (name1, name2) => {
    dispatch({ type: "SET_PLAYER_NAMES", payload: { name1, name2 } });
  };

  const setGameMode = (mode) => {
    dispatch({ type: "SET_GAME_MODE", payload: mode });
  };

  return (
    <GameContext.Provider
      value={{
        game,
        updateBoard,
        resetBoard,
        roundComplete,
        restartGame,
        setPlayerNames,
        setGameMode,
      }}
    >
      {props.children}
    </GameContext.Provider>
  );
};
