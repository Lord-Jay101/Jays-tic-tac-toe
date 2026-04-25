import React from "react";
import { PlayerWrapper, AvatarWrapper } from "./Player.styled";
// import Avatar from "react-nice-avatar";
import { Subtitle } from "../../styles/General.styled";

function Player({ player, isPlayerActive, turnTimer }) {
  return (
    <PlayerWrapper>
      <AvatarWrapper isPlayerActive={isPlayerActive ?? false}>
        {/* <Avatar {...player.avatarConfig} /> */}
      </AvatarWrapper>

      <Subtitle>
        {player.name} ({player.choice.toUpperCase()})
      </Subtitle>
      <Subtitle>{isPlayerActive ? `Time: ${turnTimer}s` : "Waiting..."}</Subtitle>
      <Subtitle>{player.score}</Subtitle>
    </PlayerWrapper>
  );
}

export default Player;
