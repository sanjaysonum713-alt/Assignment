// import React, { use } from 'react';
// import { useEffect,useRef,createRef} from 'react';
// import Note from './Note.jsx';
// const Notes = ({notes = [], setNotes = () => {}}) => {
//     useEffect(() => {
//         const savedNotes = JSON.parse(localStorage.getItem('notes')) || [];

//         const updateNotes= notes.map((note)=>{
//             const savedNote = savedNotes.find((n) => n.id === note.id);
//             if (savedNote) {
//                 return {...note, position: savedNote.position};
//             }else{
//                 const position = determineNewPosition();
//                 return {...note, position};
//             }
//         });
//         setNotes(updateNotes);
//         localStorage.setItem('notes', JSON.stringify(updateNotes));
//     },[notes.length]);

//     const noteRefs = useRef([]);

//     const determineNewPosition = () => {
//         const maxX = window.innerWidth - 250;
//         const maxY = window.innerHeight - 250;

//         return {
//             x: Math.floor(Math.random() * maxX),
//             y: Math.floor(Math.random() * maxY),    
//         }
//     }
//     const handleDragStart = (e, id) => {
//         const noteRef = noteRefs.current[id];
//         const rect = noteRef.current.getBoundingClientRect();
//         const offsetX = e.clientX - rect.left;
//         const offsetY = e.clientY - rect.top;
//         const startPos = note;

//         const handleMouseUp = () => {
//             document.removeEventListener('mousemove', handleMouseMove);
//             document.removeEventListener('mouseup', handleMouseUp);   
//             const finalRect = noteRef.getBoundingClientRect();
//             const newPosition = { x: finalRect.left, y: finalRect.top };
//             if (false){

//             }else{
//                updateNotePosition(id, newPosition); 
//             }
//         };
//         const handleMouseMove = (e) => {
//             const newX = e.clientX - offsetX;;
//             const newY = e.clientY - offsetY;
//             noteRef.current.style.left=`${newX}px`;
//             noteRef.current.style.top=`${newY}px`;
//         };

//         document.addEventListener('mousemove', handleMouseMove);
//         document.addEventListener('mouseup', handleMouseUp);   
//         console.log(offsetX);
//         console.log(offsetY);
//         console.log(rect);
//     };
//     const updateNotePosition = (id, position) => {
//         const updatedNotes = notes.map((note) => {
//             if (note.id === id) {
//                 return { ...note, position };
//             }
//             return note;
//         });
//         setNotes(updatedNotes);
//         localStorage.setItem('notes', JSON.stringify(updatedNotes));
//     };

//     return (
//         <div>
//             {notes.map((note) => {
//                 return <Note key={note.id} 
//                 ref={noteRefs.current[note.id]?noteRefs.current[note.id]
//                     :(noteRefs.current[note.id] = createRef())
//                 }
//                 initialPos={note.position} 
//                 content={note.text}
//                 onMouseDown={(e) => handleDragStart(e, note.id)}
                
//                 />;
//             })}
//         </div>
//     );
// };

// export default Notes;




import React, { useEffect, useRef, createRef, useState } from "react";
import Note from "./Note.jsx";

const Notes = ({ notes = [], setNotes = () => {} }) => {
  const noteRefs = useRef({});
  const [newNoteText, setNewNoteText] = useState("");

  // 🧠 Load saved notes or set initial random positions
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];

    const updatedNotes = notes.map((note) => {
      const savedNote = savedNotes.find((n) => n.id === note.id);
      if (savedNote) {
        return { ...note, position: savedNote.position };
      } else {
        const position = determineNewPosition();
        return { ...note, position };
      }
    });

    setNotes(updatedNotes);
    localStorage.setItem("notes", JSON.stringify(updatedNotes));
  }, [notes.length]);

  // 📍 Generate a random new position
  const determineNewPosition = () => {
    const maxX = window.innerWidth - 250;
    const maxY = window.innerHeight - 250;
    return {
      x: Math.floor(Math.random() * maxX),
      y: Math.floor(Math.random() * maxY),
    };
  };

  // 🆕 Add new note handler
  const handleAddNote = () => {
    if (!newNoteText.trim()) return;

    const newNote = {
      id: Date.now(),
      text: newNoteText.trim(),
      position: determineNewPosition(),
    };

    const updatedNotes = [...notes, newNote];
    setNotes(updatedNotes);
    localStorage.setItem("notes", JSON.stringify(updatedNotes));
    setNewNoteText("");
  };

  // 🖱️ Handle dragging logic
  const handleDragStart = (e, id) => {
    const noteRef = noteRefs.current[id];
    if (!noteRef || !noteRef.current) return;

    const rect = noteRef.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;

    // store original position
    const note = notes.find((n) => n.id === id);
    const startPos = note.position;

    const handleMouseMove = (e) => {
      const newX = e.clientX - offsetX;
      const newY = e.clientY - offsetY;
      noteRef.current.style.left = `${newX}px`;
      noteRef.current.style.top = `${newY}px`;
    };

    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);

      const finalRect = noteRef.current.getBoundingClientRect();
      const newPosition = { x: finalRect.left, y: finalRect.top };

      // Check overlap — if overlapping, reset
      const isOverlapping = checkForOverlap(id);
      if (isOverlapping) {
        noteRef.current.style.left = `${startPos.x}px`;
        noteRef.current.style.top = `${startPos.y}px`;
      } else {
        updateNotePosition(id, newPosition);
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  // 🧩 Detect overlap
  const checkForOverlap = (id) => {
    const currentRef = noteRefs.current[id];
    if (!currentRef || !currentRef.current) return false;

    const currentRect = currentRef.current.getBoundingClientRect();

    return notes.some((note) => {
      if (note.id === id) return false;
      const otherRef = noteRefs.current[note.id];
      if (!otherRef || !otherRef.current) return false;

      const otherRect = otherRef.current.getBoundingClientRect();
      const overlap = !(
        currentRect.right < otherRect.left ||
        currentRect.left > otherRect.right ||
        currentRect.bottom < otherRect.top ||
        currentRect.top > otherRect.bottom
      );
      return overlap;
    });
  };

  // 💾 Save new positions
  const updateNotePosition = (id, position) => {
    const updatedNotes = notes.map((note) =>
      note.id === id ? { ...note, position } : note
    );
    setNotes(updatedNotes);
    localStorage.setItem("notes", JSON.stringify(updatedNotes));
  };

  // 🧱 Render Notes + Add Note Bar
  return (
    <div>
      {/* 🟢 Add Note Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "10px",
          backgroundColor: "#282c34",
          color: "white",
          position: "sticky",
          top: 0,
          zIndex: 1000,
        }}
      >
        <input
          type="text"
          placeholder="Write your note..."
          value={newNoteText}
          onChange={(e) => setNewNoteText(e.target.value)}
          style={{
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            width: "300px",
          }}
        />
        <button
          onClick={handleAddNote}
          style={{
            backgroundColor: "#4caf50",
            color: "white",
            border: "none",
            padding: "8px 12px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
           Add Note
        </button>
      </div>


      {notes.map((note) => {
        if (!noteRefs.current[note.id]) {
          noteRefs.current[note.id] = createRef();
        }

        return (
          <Note
            key={note.id}
            ref={noteRefs.current[note.id]}
            initialPos={note.position}
            content={note.text}
            onMouseDown={(e) => handleDragStart(e, note.id)}
          />
        );
      })}
    </div>
  );
};

export default Notes;
