import React, { useContext, useState } from "react";
import { Container, Title, Subtitle } from "../../styles/General.styled";
import Button from "../../components/Button/Button";
import { useNavigate } from "react-router-dom";
import { SfxContext } from "../../contexts/SfxContext";
import { GameContext } from "../../contexts/GameContext";
import { Input } from "./Home.styled";

function Home() {
  const navigate = useNavigate();
  const { hoverSfx, clickSfx } = useContext(SfxContext);
  const { setPlayerNames, setGameMode } = useContext(GameContext);

  const [player1, setPlayer1] = useState("");
  const [player2, setPlayer2] = useState("");
  const [mode, setMode] = useState("pvp");

  const startGame = () => {
    clickSfx();

    const p1 = player1.trim() || "Player 1";
    const p2 = mode === "pvc" ? "Computer" : player2.trim() || "Player 2";

    setGameMode(mode);
    setPlayerNames(p1, p2);
    navigate("/game-on");
  };

  return (
    <Container columnBased>
      <Title>TicTacToe</Title>
      <Subtitle>Choose to play vs friend or vs CPU <br /> then enter name(s) and start game 😁</Subtitle>
      <Button
        color={mode === "pvp" ? "#8437f9" : "#2f2f45"}
        onMouseEnter={() => hoverSfx()}
        onClick={() => {
          clickSfx();
          setMode("pvp");
        }}
      >
        Player vs Player
      </Button>
      <Button
        color={mode === "pvc" ? "#8437f9" : "#2f2f45"}
        onMouseEnter={() => hoverSfx()}
        onClick={() => {
          clickSfx();
          setMode("pvc");
        }}
      >
        Player vs Computer
      </Button>

      <Input
        type="text"
        placeholder="Player 1 Name"
        value={player1}
        onChange={(e) => setPlayer1(e.target.value)}
      />

      {mode === "pvp" ? (
        <Input
          type="text"
          placeholder="Player 2 Name"
          value={player2}
          onChange={(e) => setPlayer2(e.target.value)}
        />
      ) : null}

      <Button
        onClick={startGame}
        onMouseEnter={() => hoverSfx()}
      >
        Play Now
      </Button>
    </Container>
  );
}

export default Home;