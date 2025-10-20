import React, { useState } from "react";
import AddNoteForm from "./components/AddNoteForm";
import NotesList from "./components/NotesList";

const App = () => {
  const [task, setTask] = useState([]);

  const addTaskHandler = (newTask) => {
    setTask((prev) => [...prev, newTask]);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 grid sm:grid-cols-2 gap-6">
      <AddNoteForm onAddTask={addTaskHandler} />
      <NotesList task={task} />
    </div>
  );
};

export default App;
