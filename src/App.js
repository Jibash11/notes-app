import React, { useState, useRef } from "react";

// --- Higher Order Component ---
function withLogger(WrappedComponent) {
  return function WithLogger(props) {
    console.log("Rendering:", WrappedComponent.name, "with props:", props);
    return <WrappedComponent {...props} />;
  };
}

// --- Note Input Component ---
function NoteInput({ onAddNote }) {
  const inputRef = useRef();

  const handleAdd = () => {
    if (inputRef.current.value.trim() !== "") {
      onAddNote(inputRef.current.value);
      inputRef.current.value = "";
      inputRef.current.focus(); // Using ref to focus input again
    }
  };

  return (
    <div className="note-input">
      <input
        ref={inputRef}
        type="text"
        placeholder="Write a note..."
        className="note-input-field"
      />
      <button onClick={handleAdd} className="note-button">Add</button>
    </div>
  );
}

// --- Note List Component ---
function NoteList({ notes }) {
  return (
    <div className="note-list">
      {notes.map((note, index) => (
        <div key={index} className="note-card">
          {note}
        </div>
      ))}
    </div>
  );
}

// Wrap NoteList with HOC
const NoteListWithLogger = withLogger(NoteList);

// --- Main App Component ---
export default function App() {
  const [notes, setNotes] = useState([]);

  const addNote = (newNote) => {
    setNotes([...notes, newNote]);
  };

  return (
    <div className="app-container">
      <h1 className="app-title"> Note Taking App</h1>
      <NoteInput onAddNote={addNote} />
      <NoteListWithLogger notes={notes} />
    </div>
  );
}

/* --- CSS --- */
const styles = `
  .app-container {
    max-width: 400px;
    margin: 50px auto;
    padding: 20px;
    border: 2px solid #ccc;
    border-radius: 12px;
    background: #fff;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    font-family: Arial, sans-serif;
  }
  .app-title {
    text-align: center;
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 20px;
  }
  .note-input {
    display: flex;
    gap: 8px;
    margin-bottom: 16px;
  }
  .note-input-field {
    flex: 1;
    padding: 8px;
    border: 1px solid #aaa;
    border-radius: 6px;
  }
  .note-button {
    padding: 8px 16px;
    background-color: #4caf50;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
  }
  .note-button:hover {
    background-color: #45a049;
  }
  .note-list {
    display: grid;
    gap: 10px;
  }
  .note-card {
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 8px;
    background: #f9f9f9;
  }
`;

// Inject CSS dynamically
document.head.insertAdjacentHTML(
  "beforeend",
  `<style>${styles}</style>`
);
