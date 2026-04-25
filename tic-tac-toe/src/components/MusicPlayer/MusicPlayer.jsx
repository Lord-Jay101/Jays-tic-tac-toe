import React, { useContext, useRef, useState } from "react";
import { MusicPlayerWrapper, PlayIcon, PauseIcon, NextIcon } from "./MusicPlayer.styled";
import playList from "../../utils/MusicUtils/playlist";
import { randomizeIndex } from "../../utils/MusicUtils";
import { SfxContext } from "../../contexts/SfxContext";
import { Text } from "../../styles/General.styled";

function MusicPlayer() {
  const { hoverSfx, clickSfx } = useContext(SfxContext);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState(randomizeIndex(playList));

  const playerRef = useRef(null);

  // ▶️ Play
  const handlePlay = () => {
    clickSfx();

    const audio = playerRef.current;
    if (!audio) return;

    audio.volume = 0.1;
    audio.play().catch(() => {});

    setIsPlaying(true);
  };

  // ⏸ Pause
  const handlePause = () => {
    clickSfx();

    const audio = playerRef.current;
    if (!audio) return;

    audio.pause();
    setIsPlaying(false);
  };

  // ⏭ Shuffle (FIXED)
  const shuffleHandler = () => {
    clickSfx();

    const audio = playerRef.current;
    if (!audio) return;

    const nextSong = randomizeIndex(playList);

    audio.pause();
    audio.src = playList[nextSong];
    audio.load();

    audio.play().catch(() => {}); //

    setCurrentSong(nextSong);
    setIsPlaying(true);
  };

  const displaySong =
    playList[currentSong].split("/").pop() || playList[currentSong];

  return (
    <MusicPlayerWrapper>
      {isPlaying ? (
        <PauseIcon onClick={handlePause} onMouseEnter={hoverSfx} />
      ) : (
        <PlayIcon onClick={handlePlay} onMouseEnter={hoverSfx} />
      )}

      <NextIcon onClick={shuffleHandler} onMouseEnter={hoverSfx} />

      <audio
        ref={playerRef}
        src={playList[currentSong]}
        onEnded={shuffleHandler}
      />

      <Text>{displaySong}</Text>
    </MusicPlayerWrapper>
  );
}

export default MusicPlayer;