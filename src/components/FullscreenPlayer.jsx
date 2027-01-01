import React from "react";
import { X, Mic2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const FullscreenPlayer = ({ currentSong, onClose }) => {
  const navigate = useNavigate();

  if (!currentSong) return null;

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-neutral-800 to-neutral-900 flex flex-col z-[999] overflow-y-auto">
      
      <div className="flex justify-between items-center px-6 py-4">
        <h1 className="text-white text-lg font-semibold">
          {currentSong.title}
        </h1>

        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              onClose();
              navigate("/lyrics");
            }}
            className="p-2 hover:bg-neutral-700 rounded-full"
          >
            <Mic2 size={20} className="text-white" />
          </button>

          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-700 rounded-full"
          >
            <X size={20} className="text-white" />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center py-10">
        <div className="w-[600px] h-[600px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px]">
          <img
            src={currentSong.image}
            alt={currentSong.title}
            className="w-full h-full object-cover rounded-xl shadow-2xl"
          />
        </div>
      </div>

      <div className="px-10 pb-20 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto w-full">
        
        <div className="bg-neutral-800/70 rounded-2xl p-6">
          <h2 className="text-white text-lg font-bold mb-3">
            About the artist
          </h2>
          <img
            src={currentSong.artistImage}
            alt={currentSong.artist}
            className="rounded-xl mb-4"
          />
          <p className="text-white font-semibold">
            {currentSong.artist}
          </p>
          <p className="text-neutral-400 text-sm mb-2">
            {currentSong.monthlyListeners} monthly listeners
          </p>
          <p className="text-neutral-300 text-sm">
            {currentSong.artistDescription}
          </p>
        </div>

        <div className="bg-neutral-800/70 rounded-2xl p-6">
          <h2 className="text-white text-lg font-bold mb-3">
            Credits
          </h2>
          {currentSong.credits?.map((credit, i) => (
            <p key={i} className="text-neutral-300 text-sm">
              <span className="text-white font-semibold">
                {credit.name}
              </span>{" "}
              — {credit.role}
            </p>
          ))}
        </div>

        <div className="bg-neutral-800/70 rounded-2xl p-6">
          <h2 className="text-white text-lg font-bold mb-3">
            On tour
          </h2>
          {currentSong.tour?.map((event, i) => (
            <div key={i} className="mb-2">
              <p className="text-white font-semibold">
                {event.city}
              </p>
              <p className="text-neutral-400 text-sm">
                {event.date}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-neutral-800/70 rounded-2xl p-6">
          <h2 className="text-white text-lg font-bold mb-3">
            Your queue
          </h2>
          <p className="text-neutral-400 text-sm">
            {currentSong.queue?.length
              ? currentSong.queue.join(", ")
              : "Your queue is empty"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FullscreenPlayer;
