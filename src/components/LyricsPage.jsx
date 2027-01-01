import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
} from "react";

import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import lyricsData from "../lyrics";

// Parse normal and timestamped lyrics

const parseLyrics = (raw) => {
  const rows = raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const timedLyrics = [];

  for (const row of rows) {
    const tags = row.match(
      /^((?:\[\d+:\d{2}(?:\.\d+)?\]\s*)+)(.*)$/
    );

    if (!tags) continue;

    for (const match of tags[1].matchAll(
      /\[(\d+):(\d{2}(?:\.\d+)?)\]/g
    )) {
      timedLyrics.push({
        time: Number(match[1]) * 60 + Number(match[2]),
        text: tags[2].trim() || "♪",
      });
    }
  }

  if (timedLyrics.length > 0) {
    return timedLyrics.sort((a, b) => a.time - b.time);
  }

  return rows.map((text) => ({
    text,
  }));
};

const LyricsPage = ({ currentSong, audioRef }) => {
  const navigate = useNavigate();

  const songId = currentSong?.id;

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Controls visibility
  const [showControls, setShowControls] = useState(true);

  const activeLineRef = useRef(null);
  const lyricsContainerRef = useRef(null);
  const hideTimerRef = useRef(null);

  // Change this value to adjust hiding time
  const AUTO_HIDE_TIME = 3000;

  // Load lyrics

  const lyrics = useMemo(() => {
    const rawLyrics = lyricsData[Number(songId)] || "";

    return parseLyrics(rawLyrics);
  }, [songId]);

  const estimatedTiming =
    lyrics.length > 0 && lyrics[0].time === undefined;

  // Close lyrics page

  const handleClose = useCallback(() => {
    if (currentSong) {
      navigate(-1);
    } else {
      navigate("/");
    }
  }, [navigate, currentSong]);

  // Automatically show and hide controls

  const resetHideTimer = useCallback(() => {
    setShowControls(true);

    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
    }

    hideTimerRef.current = setTimeout(() => {
      setShowControls(false);
    }, AUTO_HIDE_TIME);
  }, []);

  // Detect user activity

  useEffect(() => {
    const handleKeyboard = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
        return;
      }

      resetHideTimer();
    };

    const activityEvents = [
      "mousemove",
      "mousedown",
      "touchstart",
      "touchmove",
      "wheel",
      "pointerdown",
      "pointermove",
      "focusin",
    ];

    activityEvents.forEach((event) => {
      window.addEventListener(event, resetHideTimer, {
        passive: true,
      });
    });

    window.addEventListener("keydown", handleKeyboard);

    resetHideTimer();

    return () => {
      activityEvents.forEach((event) => {
        window.removeEventListener(event, resetHideTimer);
      });

      window.removeEventListener(
        "keydown",
        handleKeyboard
      );

      clearTimeout(hideTimerRef.current);
    };
  }, [resetHideTimer, handleClose]);

  // Fullscreen layout and body scroll lock

  useEffect(() => {
    document.body.classList.add("lyrics-mode");

    return () => {
      document.body.classList.remove("lyrics-mode");
      document.body.classList.remove("lyrics-idle");
    };
  }, []);

  // Control player bar visibility

  useEffect(() => {
    document.body.classList.toggle(
      "lyrics-idle",
      !showControls
    );

    return () => {
      document.body.classList.remove("lyrics-idle");
    };
  }, [showControls]);

  // Connect lyrics with actual audio

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const syncAudio = () => {
      setCurrentTime(audio.currentTime || 0);

      setDuration(
        Number.isFinite(audio.duration)
          ? audio.duration
          : 0
      );
    };

    syncAudio();

    const events = [
      "loadedmetadata",
      "durationchange",
      "timeupdate",
      "seeking",
      "seeked",
      "emptied",
    ];

    events.forEach((event) => {
      audio.addEventListener(event, syncAudio);
    });

    return () => {
      events.forEach((event) => {
        audio.removeEventListener(event, syncAudio);
      });
    };
  }, [audioRef, songId]);

  // Calculate lyric timing

  const getLineTime = (index) => {
    if (estimatedTiming) {
      return (duration * index) / lyrics.length;
    }

    return lyrics[index].time;
  };

  // Find active line

  let activeIndex = -1;

  if (!estimatedTiming || duration > 0) {
    for (
      let i = 0;
      i < lyrics.length && getLineTime(i) <= currentTime;
      i++
    ) {
      activeIndex = i;
    }
  }

  // Smooth automatic scrolling

  useEffect(() => {
    const container = lyricsContainerRef.current;
    const activeLine = activeLineRef.current;

    if (!container) return;

    const scrollPosition = activeLine
      ? activeLine.offsetTop +
        (activeLine.offsetHeight - container.clientHeight) / 2
      : 0;

    container.scrollTo({
      top: scrollPosition,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",
    });
  }, [activeIndex, songId]);

  // Click lyrics to seek

  const handleLyricClick = (index) => {
    const audio = audioRef.current;

    if (!audio || !duration) return;

    const targetTime = Math.min(
      duration,
      getLineTime(index)
    );

    audio.currentTime = targetTime;

    setCurrentTime(targetTime);

    resetHideTimer();
  };

  return (
    <>
      {/* CUSTOM FULLSCREEN STYLING */}

      <style>{`

        body.lyrics-mode {
          overflow: hidden !important;
        }

        /* PLAYER BAR */

        body.lyrics-mode #main-player-bar {
          z-index: 10001 !important;
          opacity: 1;
          transform: translateY(0);
          background: rgba(0, 0, 0, 0.55) !important;
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border-top: 1px solid rgba(255,255,255,0.05);
          transition:
            opacity 0.5s ease,
            transform 0.5s ease;
        }

        /* HIDE PLAYER BAR */

        body.lyrics-mode.lyrics-idle #main-player-bar {
          opacity: 0 !important;
          transform: translateY(110%) !important;
          pointer-events: none !important;
        }

        /* HIDE MOUSE CURSOR */

        body.lyrics-mode.lyrics-idle,
        body.lyrics-mode.lyrics-idle * {
          cursor: none !important;
        }

        /* FULLSCREEN LYRICS */

        .immersive-lyrics {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100dvh;
          z-index: 10000;
          overflow: hidden;
          background: #101010;
          isolation: isolate;
          animation: lyricsEnter 0.5s ease;
        }

        @keyframes lyricsEnter {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }

        /* ALBUM BACKGROUND */

        .lyrics-background {
          position: absolute;
          inset: -100px;
          width: calc(100% + 200px);
          height: calc(100% + 200px);
          object-fit: cover;
          filter: blur(100px) saturate(150%);
          transform: scale(1.15);
          pointer-events: none;
          z-index: -3;
        }

        .lyrics-dark-overlay {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(
              180deg,
              rgba(0,0,0,0.58) 0%,
              rgba(0,0,0,0.48) 45%,
              rgba(0,0,0,0.75) 100%
            );
          pointer-events: none;
          z-index: -2;
        }

        /* LYRICS SCROLL AREA */

        .lyrics-scroll-area {
          position: relative;
          width: 100%;
          height: 100%;
          overflow-y: auto;
          overflow-x: hidden;
          scrollbar-width: none;
          -ms-overflow-style: none;
          overscroll-behavior: contain;

          mask-image: linear-gradient(
            to bottom,
            transparent 0%,
            black 20%,
            black 80%,
            transparent 100%
          );

          -webkit-mask-image: linear-gradient(
            to bottom,
            transparent 0%,
            black 20%,
            black 80%,
            transparent 100%
          );
        }

        .lyrics-scroll-area::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }

        /* LYRICS CONTENT */

        .lyrics-content {
          width: 82%;
          max-width: 1250px;
          margin: 0 auto;
          padding-top: 47vh;
          padding-bottom: 47vh;
        }

        /* INDIVIDUAL LYRIC LINE */

        .lyric-line {
          display: block;
          width: 100%;
          text-align: left;
          padding: 15px 0;
          border: none;
          background: transparent;
          font-size: clamp(30px, 3.1vw, 60px);
          font-weight: 800;
          line-height: 1.3;
          letter-spacing: -0.035em;
          cursor: pointer;
          transform-origin: left center;
          transition:
            color 0.45s ease,
            opacity 0.45s ease,
            transform 0.45s ease,
            text-shadow 0.45s ease;
        }

        /* CURRENT LYRIC */

        .lyric-active {
          color: #ffffff;
          opacity: 1;
          transform: scale(1.025);
          text-shadow: 0 4px 35px rgba(255,255,255,0.15);
        }

        /* PREVIOUS LYRICS */

        .lyric-previous {
          color: rgba(255,255,255,0.55);
          transform: scale(1);
        }

        /* UPCOMING LYRICS */

        .lyric-upcoming {
          color: rgba(255,255,255,0.32);
          transform: scale(1);
        }

        @media (hover: hover) {
          .lyric-line:hover {
            color: #ffffff;
          }
        }

        /* TOP CONTROLS */

        .lyrics-top-controls {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 28px 40px;
          z-index: 20;
          pointer-events: none;
          transition:
            opacity 0.5s ease,
            transform 0.5s ease;
        }

        .lyrics-top-controls button {
          pointer-events: auto;
        }

        .lyrics-controls-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .lyrics-controls-hidden {
          opacity: 0;
          transform: translateY(-35px);
          pointer-events: none;
        }

        .lyrics-controls-hidden button {
          pointer-events: none;
        }

        /* CLOSE BUTTON */

        .lyrics-close-button {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(0,0,0,0.35);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(20px);
          transition: all 0.3s ease;
        }

        .lyrics-close-button:hover {
          background: rgba(255,255,255,0.2);
          transform: scale(1.12);
        }

        /* MOBILE RESPONSIVE */

        @media (max-width: 768px) {

          .lyrics-content {
            width: 86%;
          }

          .lyric-line {
            font-size: clamp(25px, 6vw, 38px);
            padding: 12px 0;
          }

          .lyrics-top-controls {
            padding: 20px;
          }

          .lyrics-close-button {
            width: 40px;
            height: 40px;
          }

        }

        @media (prefers-reduced-motion: reduce) {

          .immersive-lyrics,
          .lyric-line,
          .lyrics-top-controls,
          body.lyrics-mode #main-player-bar {
            animation: none;
            transition: none;
          }

        }

      `}</style>

      {/* FULLSCREEN PAGE */}

      <div className="immersive-lyrics">

        {/* DYNAMIC ALBUM BACKGROUND */}

        {currentSong?.image && (
          <img
            src={currentSong.image}
            alt=""
            className="lyrics-background"
            draggable="false"
          />
        )}

        {/* DARK OVERLAY */}

        <div className="lyrics-dark-overlay" />

        {/* TOP CONTROLS */}

        <div
          className={`lyrics-top-controls ${
            showControls || !currentSong
              ? "lyrics-controls-visible"
              : "lyrics-controls-hidden"
          }`}
        >

          {/* SONG INFORMATION */}

          <div className="flex items-center gap-4 min-w-0">

            {currentSong?.image && (
              <img
                src={currentSong.image}
                alt={currentSong.title}
                className="w-12 h-12 rounded-lg object-cover shadow-xl"
              />
            )}

            <div className="min-w-0">

              <h1 className="text-white text-lg font-bold truncate">
                {currentSong?.title || "Lyrics"}
              </h1>

              <p className="text-white/60 text-sm truncate">
                {currentSong?.artist}
              </p>

            </div>

          </div>

          {/* TOP RIGHT CLOSE BUTTON */}

          <button
            onClick={handleClose}
            className="lyrics-close-button"
            title="Close lyrics (Esc)"
            aria-label="Close lyrics"
          >
            <X size={26} strokeWidth={2} />
          </button>

        </div>

        {/* LYRICS SCROLL CONTAINER */}

        <div
          ref={lyricsContainerRef}
          className="lyrics-scroll-area"
        >

          {lyrics.length > 0 ? (

            <div
              key={songId}
              className="lyrics-content"
            >

              {lyrics.map((line, index) => (

                <button
                  key={index}
                  ref={
                    index === activeIndex
                      ? activeLineRef
                      : null
                  }
                  aria-current={
                    index === activeIndex
                      ? "true"
                      : undefined
                  }
                  disabled={!duration}
                  onClick={() => handleLyricClick(index)}
                  className={`lyric-line ${
                    index === activeIndex
                      ? "lyric-active"
                      : index < activeIndex
                      ? "lyric-previous"
                      : "lyric-upcoming"
                  }`}
                >

                  {line.text}

                </button>

              ))}

            </div>

          ) : (

            /* NO LYRICS AVAILABLE */

            <div className="flex flex-col items-center justify-center h-full gap-4 text-center px-6">

              <h1 className="text-white text-4xl font-bold">

                {currentSong
                  ? "No lyrics available"
                  : "No song playing"}

              </h1>

              {currentSong && (
                <p className="text-white/50 text-lg">
                  Lyrics haven't been added for this song yet.
                </p>
              )}

            </div>

          )}

        </div>

      </div>
    </>
  );
};

export default LyricsPage;