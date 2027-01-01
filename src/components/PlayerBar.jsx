import React, { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  Shuffle,
  Mic,
  Maximize,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { songs } from "../mockData";

const pick = (list) =>
  list[Math.floor(Math.random() * list.length)];

const formatTime = (time) => {
  if (!Number.isFinite(time)) return "0:00";

  const min = Math.floor(time / 60);
  const sec = Math.floor(time % 60)
    .toString()
    .padStart(2, "0");

  return `${min}:${sec}`;
};

const togglePlayback = (audio) => {
  if (!audio) return;

  if (audio.paused) {
    audio.play().catch((error) => {
      console.log("Playback error:", error);
    });
  } else {
    audio.pause();
  }
};

const PlayerBar = ({
  currentSong,
  setCurrentSong,
  likedSongs = [],
  isLikedPage,
  onSongInfoClick,
  audioRef,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isLyricsOpen = location.pathname === "/lyrics";

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [shuffle, setShuffle] = useState(true);

  const playedSongs = useRef(new Set());
  const history = useRef([]);

  // Volume control
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [audioRef, volume]);

  // Play whenever the selected song changes
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    setProgress(0);
    setDuration(0);

    audio.play().catch((error) => {
      if (error.name !== "AbortError") {
        console.log("Autoplay blocked:", error);
      }
    });
  }, [audioRef, currentSong.id, currentSong.url]);

  // Remember played songs
  useEffect(() => {
    if (!isLikedPage && shuffle) {
      playedSongs.current.add(currentSong.id);
    }
  }, [currentSong.id, isLikedPage, shuffle]);

  // GLOBAL SPACEBAR PLAY / PAUSE CONTROL

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code !== "Space") return;

      // Allow normal typing in search bars and text fields
      if (
        e.target.closest?.(
          'textarea, select, input:not([type="range"]):not([type="button"]):not([type="submit"]), [contenteditable="true"]'
        )
      ) {
        return;
      }

      if (e.ctrlKey || e.altKey || e.metaKey) return;

      // Prevent previously clicked button from activating
      e.preventDefault();

      // Prevent continuous toggling when holding Space
      if (e.repeat) return;

      // Play or pause current audio
      const audio = audioRef.current;

      if (!audio) return;

      if (audio.paused) {
        audio.play().catch((error) => {
          console.log("Playback error:", error);
        });
      } else {
        audio.pause();
      }
    };

    const handleKeyUp = (e) => {
      if (e.code !== "Space") return;

      if (
        e.target.closest?.(
          'textarea, select, input:not([type="range"]):not([type="button"]):not([type="submit"]), [contenteditable="true"]'
        )
      ) {
        return;
      }

      if (e.ctrlKey || e.altKey || e.metaKey) return;

      e.preventDefault();
    };

    window.addEventListener("keydown", handleKeyDown, true);
    window.addEventListener("keyup", handleKeyUp, true);

    return () => {
      window.removeEventListener("keydown", handleKeyDown, true);
      window.removeEventListener("keyup", handleKeyUp, true);
    };
  }, [audioRef]);

  // Play and pause
  const togglePlayPause = () => {
    togglePlayback(audioRef.current);
  };

  // Volume change
  const handleVolumeChange = (e) => {
    setVolume(parseFloat(e.target.value));
  };

  // Seek song
  const handleSeek = (e) => {
    const time = parseFloat(e.target.value);

    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setProgress(time);
    }
  };

  // Lyrics microphone button
  const handleLyricsClick = () => {
    if (!currentSong) return;

    if (isLyricsOpen) {
      navigate(-1);
    } else {
      navigate("/lyrics");
    }
  };

  // Sequential playback
  const adjacentSong = (queue, direction) => {
    if (!queue.length) return null;

    const index = queue.findIndex(
      (song) => song.id === currentSong.id
    );

    if (index < 0) {
      return queue[direction === 1 ? 0 : queue.length - 1];
    }

    return queue[
      (index + direction + queue.length) % queue.length
    ];
  };

  // Get next song
  const getNextSong = () => {
    if (isLikedPage) {
      return adjacentSong(likedSongs, 1);
    }

    if (!shuffle) {
      const sortedSongs = [...songs].sort((a, b) =>
        a.title.localeCompare(b.title)
      );

      return adjacentSong(sortedSongs, 1);
    }

    const remainingSongs = songs.filter(
      (song) =>
        song.id !== currentSong.id &&
        !playedSongs.current.has(song.id)
    );

    // Same artist songs first
    const sameArtistSongs = remainingSongs.filter(
      (song) => song.artist === currentSong.artist
    );

    if (sameArtistSongs.length > 0) {
      return pick(sameArtistSongs);
    }

    // Global shuffle
    if (remainingSongs.length > 0) {
      return pick(remainingSongs);
    }

    // Reset after all songs have played
    playedSongs.current.clear();

    return (
      pick(
        songs.filter((song) => song.id !== currentSong.id)
      ) || currentSong
    );
  };

  // Next song
  const handleSkipForward = () => {
    const nextSong = getNextSong();

    if (!nextSong) return;

    if (nextSong.id === currentSong.id) {
      const audio = audioRef.current;

      audio.currentTime = 0;

      if (audio.paused) {
        togglePlayback(audio);
      }

      return;
    }

    if (!isLikedPage) {
      history.current.push(currentSong);
    }

    setCurrentSong(nextSong);
  };

  // Previous song
  const handleSkipBack = () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.currentTime > 5) {
      audio.currentTime = 0;
      return;
    }

    const previousSong = isLikedPage
      ? adjacentSong(likedSongs, -1)
      : history.current.pop();

    if (previousSong) {
      setCurrentSong(previousSong);
    } else {
      audio.currentTime = 0;
    }
  };

  return (
    <div
      id="main-player-bar"
      className="h-24 bg-black px-4 fixed bottom-0 left-0 right-0 z-50 flex flex-col justify-center transition-all duration-500 ease-in-out"
    >

      <div className="flex justify-between items-center w-full">

        {/* LEFT SIDE - SONG DETAILS */}

        <button
          onClick={onSongInfoClick}
          className="flex items-center gap-4 w-1/4 text-left cursor-pointer"
        >
          <img
            src={currentSong.image}
            alt={currentSong.title}
            className="w-14 h-14 object-cover rounded"
          />

          <span className="overflow-hidden">

            <span className="block text-sm font-semibold truncate">
              {currentSong.title}
            </span>

            <span className="block text-xs text-zinc-400 truncate">
              {currentSong.artist}
            </span>

          </span>
        </button>

        {/* CENTER - MUSIC CONTROLS */}

        <div className="flex flex-col items-center justify-center w-2/4">

          <div className="flex items-center gap-5 mb-1">

            {/* Previous */}

            <button
              onClick={handleSkipBack}
              title="Previous"
              className="hover:scale-110 transition-transform"
            >
              <SkipBack />
            </button>

            {/* Play Pause */}

            <button
              onClick={togglePlayPause}
              title={isPlaying ? "Pause" : "Play"}
              className="bg-white text-black p-1 rounded-full w-8 h-8 hover:scale-110 transition-transform"
            >
              {isPlaying ? <Pause /> : <Play />}
            </button>

            {/* Next */}

            <button
              onClick={handleSkipForward}
              title="Next"
              className="hover:scale-110 transition-transform"
            >
              <SkipForward />
            </button>

            {/* Shuffle */}

            <button
              onClick={() => setShuffle((prev) => !prev)}
              disabled={isLikedPage}
              title="Toggle Shuffle"
              aria-pressed={shuffle && !isLikedPage}
            >
              <Shuffle
                className={`w-5 h-5 ${shuffle && !isLikedPage
                  ? "text-white"
                  : "text-zinc-500"
                  }`}
              />
            </button>

          </div>

          {/* Progress Bar */}

          <div className="flex items-center gap-2 w-full px-4">

            <span className="text-xs text-white w-10 text-right">
              {formatTime(progress)}
            </span>

            <input
              type="range"
              aria-label="Seek"
              min="0"
              max={duration}
              step="0.1"
              value={Math.min(progress, duration)}
              onChange={handleSeek}
              className="w-full accent-white cursor-pointer"
            />

            <span className="text-xs text-white w-10 text-left">
              {formatTime(duration)}
            </span>

          </div>

        </div>

        {/* RIGHT SIDE - LYRICS AND VOLUME */}

        <div className="flex items-center gap-3 justify-end w-1/4 pr-4">

          {/* MICROPHONE BUTTON */}

          <button
            onClick={handleLyricsClick}
            title={isLyricsOpen ? "Close Lyrics" : "Lyrics"}
            aria-pressed={isLyricsOpen}
            className="relative p-2 hover:bg-zinc-800 rounded-full transition-all duration-300 hover:scale-110"
          >
            <Mic
              className={`w-5 h-5 ${isLyricsOpen
                ? "text-green-500"
                : "text-white"
                }`}
            />

            {isLyricsOpen && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-green-500 rounded-full" />
            )}

          </button>

          {/* FULLSCREEN BUTTON */}

          <button
            onClick={onSongInfoClick}
            title="Fullscreen"
            className="p-2 hover:bg-zinc-800 rounded-full hover:scale-110 transition-all"
          >
            <Maximize className="w-5 h-5" />
          </button>

          {/* VOLUME */}

          <Volume2 className="w-5 h-5" />

          <input
            type="range"
            aria-label="Volume"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            className="w-24 accent-white cursor-pointer"
          />

        </div>

      </div>

      {/* SHARED AUDIO PLAYER */}

      <audio
        ref={audioRef}
        src={currentSong.url}
        onPlaying={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setIsPlaying(false)}
        onTimeUpdate={(e) =>
          setProgress(e.currentTarget.currentTime)
        }
        onDurationChange={(e) =>
          setDuration(
            Number.isFinite(e.currentTarget.duration)
              ? e.currentTarget.duration
              : 0
          )
        }
        onEnded={handleSkipForward}
      />

    </div>
  );
};

export default PlayerBar;