import React from "react";

const NoteCard = ({ note }) => {
  return (
    <div className="bg-white text-black rounded-xl p-4 shadow-md hover:shadow-xl transition-all duration-200">
      <h3 className="font-bold text-lg mb-2">{note.title}</h3>
      <p className="text-sm text-gray-700">{note.details}</p>
    </div>
  );
};

export default NoteCard;
