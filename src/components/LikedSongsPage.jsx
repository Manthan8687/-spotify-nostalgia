import React from "react";
import { Play, Shuffle, Download, Heart } from "lucide-react";

const LikedSongsPage = ({ likedSongs = [], setCurrentSong }) => {
  return (
    <div className="w-full h-full  text-white overflow-y-auto pt-20 ml-18 mt-6 px-6">
      <div className="w-full h-64 bg-gradient-to-b from-purple-800 to-zinc-900 p-8 flex items-end pt-5">
        <div>
          <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center rounded-md shadow-lg ">
            <Heart className="text-white" size={50} />
          </div>
          <h1 className="text-5xl font-bold mt-4">Liked Songs</h1>
          <p className="text-sm mt-1 text-zinc-300">
            Manthan Parmar • {likedSongs.length} songs
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 px-8 mt-6">
        <button className="bg-green-500 w-12 h-12 rounded-full flex items-center justify-center hover:scale-105">
          <Play className="text-black" />
        </button>
        <Shuffle className="text-white cursor-pointer hover:text-green-400" />
        <Download className="text-white cursor-pointer hover:text-green-400" />
      </div>

      <div className="px-8 mt-8">
        <table className="w-full text-left bg-zinc-800">
          <thead className="text-zinc-400 text-sm border-b border-zinc-700">
            <tr>
              <th className="py-2">#</th>
              <th>Title</th>
              <th>Album</th>
              <th>Date added</th>
              <th className="text-right">⏱</th>
            </tr>
          </thead>
          <tbody>
            {likedSongs.map((song, index) => (
              <tr
                key={song.id}
                className="hover:bg-zinc-800 group text-sm cursor-pointer"
                onClick={() => setCurrentSong && setCurrentSong(song)}
              >
                <td className="py-3">{index + 1}</td>
                <td>
                  <div className="flex items-center gap-3">
                    <img src={song.image} className="w-10 h-10 rounded" />
                    <div>
                      <div className="text-white font-medium">{song.title}</div>
                      <div className="text-zinc-400">{song.artist}</div>
                    </div>
                  </div>
                </td>
                <td className="text-zinc-300">–</td>
                <td className="text-zinc-300">Jun 2025</td>
                <td className="text-right text-zinc-300">3:00</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LikedSongsPage;
