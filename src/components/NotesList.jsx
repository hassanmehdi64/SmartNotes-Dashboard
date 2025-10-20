import React from "react";
import NoteCard from "./NoteCard";

const NotesList = ({ task }) => {
  return (
    <div className="bg-neutral-900 rounded-2xl shadow-lg p-6 border border-gray-700 text-white">
      <h2 className="text-3xl font-bold mb-6">Recent Notes</h2>
      {task.length === 0 ? (
        <p className="text-gray-400">No notes yet...</p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {task.map((note, index) => (
            <NoteCard key={index} note={note} />
          ))}
        </div>
      )}
    </div>
  );
};

export default NotesList;
