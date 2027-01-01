import React from "react";

const SongInfoPanel = ({ song, onClose }) => {
  if (!song) return null;

  return (
    <div className="fixed top-16 bottom-20 right-0 w-80 bg-black text-white p-4 z-40 overflow-y-auto shadow-lg border-l border-zinc-800">
      
      <div className="flex justify-end mb-4">
        <button
          onClick={onClose}
          className="text-white text-2xl hover:text-red-500 transition"
          aria-label="Close Panel"
        >
          &times;
        </button>
      </div>

      <img
        src={song.image}
        alt={song.title}
        className="w-full h-auto rounded-xl mb-4"
      />

      <div className="mb-6">
        <h2 className="text-2xl font-bold">{song.title}</h2>
        <p className="text-zinc-400 text-lg">{song.artist}</p>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2">About the artist</h3>
        <div className="bg-zinc-900 p-4 rounded-xl">
          <img
            src={song.image || "/default-artist.jpg"}
            alt={song.artist}
            className="rounded-xl mb-3"
          />
          <h4 className="text-xl font-semibold mb-1">{song.artist}</h4>
          <p className="text-sm text-zinc-400 mb-2">66,089,827 monthly listeners</p>
          <button className="bg-white text-black px-4 py-1 rounded-full font-semibold mb-3">
            Unfollow
          </button>
          <p className="text-sm text-zinc-400">
            {song.artistBio ||
              `${song.artist} is a popular artist. Learn more about their music on Spotify.`}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SongInfoPanel;
