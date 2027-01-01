import React, { useState } from "react";
import { Library, Plus, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

const artists = [
  { img: "a1.jpg", name: "Drake" },
  { img: "a2.webp", name: "The Weekend" },
  { img: "a3.jpeg", name: "Ed Sheeran" },
  { img: "a4.jpeg", name: "Travis Scott" },
  { img: "a5.webp", name: "Future" },
  { img: "a6.jpg", name: "Playboi Carti" },
  { img: "a7.jpg", name: "King Von" },
  { img: "a8.jpg", name: "Kanye West" },
  { img: "a9.jpg", name: "21 Savage" },
  { img: "a10.jpg", name: "Young Thug" },
];

const Sidebar = ({ likedSongs = [], playlistSongs = [] }) => {
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [visibleTooltipIndex, setVisibleTooltipIndex] = useState(null);
  const navigate = useNavigate();

  return (
    <div
      className="w-20 fixed top-0 left-0 bg-zinc-900 flex flex-col items-center pt-4 z-30"
      style={{ height: "100vh" }}
    >
     
      <div className="w-12 h-12 flex items-center justify-center bg-zinc-800 rounded-xl hover:bg-zinc-700 cursor-pointer mb-4">
        <Library className="text-white" size={25} />
      </div>

      
      <div
        onClick={() => setShowPlaylist(!showPlaylist)}
        className={`w-12 h-12 flex items-center justify-center bg-zinc-800 rounded-xl hover:bg-zinc-700 cursor-pointer mb-4 ${
          showPlaylist ? "ring-2 ring-blue-500" : ""
        }`}
      >
        <Plus className="text-white" size={25} />
      </div>

      
      <div
        onClick={() => navigate("/liked")}
        className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-purple-600 to-blue-500 rounded-xl hover:opacity-80 cursor-pointer mb-4"
      >
        <Heart className="text-white" size={25} />
      </div>

      
      {showPlaylist && (
        <div className="flex flex-col items-center space-y-3 mt-2 mb-2">
          {playlistSongs.map((song) => (
            <img
              key={song.id}
              src={song.image}
              alt={song.title}
              title={song.title}
              className="w-12 h-12 rounded-full object-cover border-2 border-blue-500"
            />
          ))}
          {playlistSongs.length === 0 && (
            <div className="text-xs text-gray-400 px-2 text-center">
              No songs in playlist
            </div>
          )}
        </div>
      )}

    
      <div className="flex flex-col items-center space-y-5 pt-2">
        {artists.map((artist, idx) => (
          <div key={idx} className="relative">
            <img
              src={artist.img}
              alt={artist.name}
              className="w-14 h-14 rounded-full object-cover hover:scale-105 transition cursor-pointer"
              onClick={() =>
                setVisibleTooltipIndex(visibleTooltipIndex === idx ? null : idx)
              }
            />
            
            {visibleTooltipIndex === idx && (
              <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-2 bg-zinc-800 text-white text-xs rounded shadow-lg z-50 whitespace-nowrap">
                <div className="font-semibold text-sm">{artist.name}</div>
                <div className="text-gray-400">Artist</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
