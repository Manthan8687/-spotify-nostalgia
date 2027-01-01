import React from "react";
import { Bell, Users, Search } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

const Header = ({ searchQuery, setSearchQuery }) => {
  const navigate = useNavigate();

  return (
    <div className="fixed top-0 left-20 right-0 z-40 bg-black px-6 py-3 flex items-center justify-between">

      
      <div className="flex items-center space-x-2">
        <button
          onClick={() => navigate(-1)}
          className="bg-black hover p-2 rounded-full"
        >
          <FontAwesomeIcon icon={faChevronLeft} className="text-white text-sm" />
        </button>
        <button
          onClick={() => navigate(1)}
          className="bg-black hover rounded-full"
        >
          <FontAwesomeIcon icon={faChevronRight} className="text-white text-sm" />
        </button>
      </div>

      
      <div className="flex-1 flex justify-center px-4">
        <div className="flex items-center space-x-3 w-full max-w-xl bg-zinc-800 px-4 py-3 rounded-full">
          <Search className="text-zinc-400" size={25} />
          <input
            type="text"
            placeholder="What do you want to play?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent outline-none text-xl w-full text-white placeholder-zinc-400"
          />
        </div>
      </div>

      
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate("/premium")}
          className="bg-white text-black px-4 py-1 text-lg font-semibold rounded-full hover:scale-105 transition"
        >
          Explore Premium
        </button>
        <Bell className="text-white cursor-pointer" />
        <Users className="text-white cursor-pointer" />
        <div className="w-8 h-8 flex items-center justify-center bg-zinc-800 rounded-full text-white cursor-pointer">
          <FontAwesomeIcon icon={faUser} />
        </div>
      </div>
    </div>
  );
};

export default Header;
