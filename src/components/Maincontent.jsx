import React from "react";
import { songs } from "../mockData";
import { Heart, Plus } from "lucide-react";

const MainContent = ({ setCurrentSong, searchQuery, onLike, onAddToPlaylist }) => {
  const filteredSongs = songs.filter((song) =>
    song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pt-20 pb-24 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 px-2">
      {filteredSongs.map((song) => (
        <div
          key={song.id}
          className="bg-zinc-900 p-4 rounded-lg hover:bg-zinc-700 transition relative group"
        >
          <img
            src={song.image}
            alt={song.title}
            onClick={() => setCurrentSong(song)}
            className="rounded mb-3 cursor-pointer"
          />
          <h3 className="text-lg font-semibold">{song.title}</h3>
          <p className="text-sm text-zinc-400">{song.artist}</p>

          <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition">
            <Heart
              size={20}
              className="text-white cursor-pointer hover:text-pink-500"
              onClick={(e) => {
                e.stopPropagation();
                onLike(song);
              }}
            />
            <Plus
              size={20}
              className="text-white cursor-pointer hover:text-green-500"
              onClick={(e) => {
                e.stopPropagation();
                onAddToPlaylist(song);
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default MainContent;
