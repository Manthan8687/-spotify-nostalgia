import React, { useState, useRef } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import MainContent from "./components/Maincontent";
import PlayerBar from "./components/PlayerBar";
import Premium from "./components/Premium";
import LikedSongsPage from "./components/LikedSongsPage";
import SongInfoPanel from "./components/SongInfoPanel";
import FullscreenPlayer from "./components/FullscreenPlayer";
import LyricsPage from "./components/LyricsPage";

function App() {
  const [currentSong, setCurrentSong] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [likedSongs, setLikedSongs] = useState([]);
  const [playlistSongs, setPlaylistSongs] = useState([]);
  const [isInLikedSongsPage, setIsInLikedSongsPage] = useState(false);
  const [showSongPanel, setShowSongPanel] = useState(false);
  const [showFullscreen, setShowFullscreen] = useState(false);

  const audioRef = useRef(null);

  const handleLike = (song) => {
    const isLiked = likedSongs.find((s) => s.id === song.id);
    if (isLiked) {
      setLikedSongs((prev) => prev.filter((s) => s.id !== song.id));
    } else {
      setLikedSongs((prev) => [...prev, song]);
    }
  };

  const handleAddToPlaylist = (song) => {
    if (!playlistSongs.find((s) => s.id === song.id)) {
      setPlaylistSongs([...playlistSongs, song]);
    }
  };

  return (
    <div className={`min-h-screen bg-black text-white ${showSongPanel ? "pr-[350px]" : ""}`}>
      <div className="flex">
        <Sidebar likedSongs={likedSongs} playlistSongs={playlistSongs} />

        <div className={`flex-1 ml-20 flex flex-col transition-all duration-300 ${showSongPanel ? "scale-[.97]" : ""}`}>
          <Header
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            shrink={showSongPanel}
          />

          <Routes>
            <Route
              path="/"
              element={
                <MainContent
                  setCurrentSong={(song) => {
                    setCurrentSong(song);
                    setIsInLikedSongsPage(false);
                  }}
                  searchQuery={searchQuery}
                  onLike={handleLike}
                  onAddToPlaylist={handleAddToPlaylist}
                />
              }
            />

            <Route path="/premium" element={<Premium />} />

            <Route
              path="/liked"
              element={
                <LikedSongsPage
                  likedSongs={likedSongs}
                  setCurrentSong={(song) => {
                    setCurrentSong(song);
                    setIsInLikedSongsPage(true);
                  }}
                />
              }
            />

            <Route
              path="/lyrics"
              element={
                <LyricsPage
                  currentSong={currentSong}
                  audioRef={audioRef}
                />
              }
            />
          </Routes>
        </div>
      </div>

      {currentSong && (
        <>
          <PlayerBar
            currentSong={currentSong}
            setCurrentSong={setCurrentSong}
            likedSongs={likedSongs}
            isLikedPage={isInLikedSongsPage}
            onSongInfoClick={() => setShowFullscreen(true)}
            audioRef={audioRef}
          />

          {showFullscreen && (
            <FullscreenPlayer
              currentSong={currentSong}
              onClose={() => setShowFullscreen(false)}
            />
          )}

          {showSongPanel && (
            <SongInfoPanel
              song={currentSong}
              onClose={() => setShowSongPanel(false)}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;
