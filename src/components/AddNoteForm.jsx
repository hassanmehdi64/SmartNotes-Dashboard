import React, { useState } from "react";

const AddNoteForm = ({ onAddTask }) => {
        const [title, setTitle] = useState("");
        const [details, setDetails] = useState("");

  let submitHandler = (e) => {
       e.preventDefault();

        if (!title.trim() || !details.trim()) return;

        // ✅ send data to parent (App.jsx)
        onAddTask({ title, details });

        setDetails("");
        setTitle("");
  };

  return (
    <div className="bg-neutral-900 rounded-2xl shadow-lg p-6 border border-gray-700 text-white">
      <h2 className="text-3xl font-bold mb-6">Add Notes</h2>

      <form className="flex flex-col gap-4" onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="p-3 rounded-lg bg-black border border-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          rows="5"
          placeholder="Write Details"
          className="p-3 rounded-lg bg-black border border-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        ></textarea>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 cursor-pointer active:scale-95"
        >
          Add Note
        </button>
      </form>
    </div>
  );
};

export default AddNoteForm;
