import React from "react";

const Artist = ({ name, image }) => {
  return (
    <div className="relative group">
      
      <img
        src={image}
        alt={name}
        className="w-14 h-14 rounded-full object-cover hover:scale-105 transition cursor-pointer"
      />

      
      <div className="absolute left-16 top-1/2 -translate-y-1/2 bg-zinc-800 text-white text-xs px-3 py-2 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-50">
        <div className="font-semibold">{name}</div>
        <div className="text-zinc-400 text-[10px]">Artist</div>
      </div>
    </div>
  );
};

export default Artist;
