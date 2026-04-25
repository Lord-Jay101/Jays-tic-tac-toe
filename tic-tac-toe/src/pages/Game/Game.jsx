import React, { useContext, useEffect } from "react";
import { Container } from "../../styles/General.styled";
import { GameBoardStyle } from "./Game.styled";
import GameCell from "../../components/GameCell/GameCell";
import { GameContext } from "../../contexts/GameContext";
import Player from "../../components/Player/Player";
import { getComputerMove, checkForWinner } from "../../utils/GameUtils";
import { ModalContext } from "../../contexts/ModalContext";
import RoundOverModal from "../../components/Modal/RoundOverModal/RoundOverModal";
import { SfxContext } from "../../contexts/SfxContext";

function Game() {
  const { game, updateBoard, roundComplete } = useContext(GameContext);
  const { handleModal } = useContext(ModalContext);
  const { clickSfx, winSfx } = useContext(SfxContext);

  useEffect(() => {
    const isComputerTurn = game.mode === "pvc" && game.player2.choice === game.turn;
    const isRoundActive = game.winningCombo.length === 0;
    if (!isComputerTurn || !isRoundActive) {
      return undefined;
    }

    const aiMove = getComputerMove(
      game.board,
      game.player2.choice,
      game.computerDifficulty
    );
    if (aiMove === null || aiMove === undefined) {
      return undefined;
    }

    const timer = setTimeout(() => {
      clickSfx();
      const nextBoard = [...game.board];
      nextBoard[aiMove] = game.turn;
      const result = checkForWinner(nextBoard);

      updateBoard(aiMove);
      if (result) {
        roundComplete(result);
        if (result !== "draw") {
          winSfx();
        }
        setTimeout(() => {
          handleModal(<RoundOverModal />);
        }, 2000);
      }
    }, 450);

    return () => clearTimeout(timer);
  }, [
    clickSfx,
    game.board,
    game.computerDifficulty,
    game.mode,
    game.player2.choice,
    game.turn,
    game.winningCombo,
    handleModal,
    roundComplete,
    updateBoard,
    winSfx,
  ]);

  return (
    <Container>
      <Player
        player={game.player1}
        isPlayerActive={game.player1.choice === game.turn}
        turnTimer={game.player1.choice === game.turn ? game.turnTimer : 10}
      />
      <GameBoardStyle>
        {game.board.map((item, index) => (
          <GameCell key={index} cellItem={item} index={index} isWinningCell={game.winningCombo.includes(index)}/>
        ))}
      </GameBoardStyle>
      <Player
        player={game.player2}
        isPlayerActive={game.player2.choice === game.turn}
        turnTimer={game.player2.choice === game.turn ? game.turnTimer : 10}
      />
    </Container>
  );
}

export default Game;
