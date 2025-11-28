import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './DayDetail.css';

function DayDetail() {
  const { date } = useParams();
  const navigate = useNavigate();
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');

  const selectedDate = new Date(date);
  const dateFormatted = selectedDate.toLocaleDateString('ca-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  useEffect(() => {
    const savedNotes = localStorage.getItem('notes');
    if (savedNotes) {
      const allNotes = JSON.parse(savedNotes);
      const dateNotes = allNotes.filter(note => note.date === date);
      setNotes(dateNotes);
    }
  }, [date]);

  useEffect(() => {
    const savedNotes = localStorage.getItem('notes');
    let allNotes = [];
    
    if (savedNotes) {
      allNotes = JSON.parse(savedNotes);
      allNotes = allNotes.filter(note => note.date !== date);
    }
    
    const updatedNotes = [...allNotes, ...notes];
    localStorage.setItem('notes', JSON.stringify(updatedNotes));
  }, [notes, date]);

  const addNote = () => {
    if (newNote.trim()) {
      const note = {
        id: Date.now().toString(),
        content: newNote,
        completed: false,
        date: date,
        createdAt: new Date().toISOString()
      };
      setNotes(prevNotes => [...prevNotes, note]);
      setNewNote('');
    }
  };

  const toggleNoteCompletion = (noteId) => {
    setNotes(prevNotes =>
      prevNotes.map(note =>
        note.id === noteId ? { ...note, completed: !note.completed } : note
      )
    );
  };

  const deleteNote = (noteId) => {
    setNotes(prevNotes => prevNotes.filter(note => note.id !== noteId));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addNote();
    }
  };

  return (
    <div className="day-detail-container">
      <button onClick={() => navigate('/calendar')} className="back-button">
        &larr; Tornar al calendari
      </button>

      <h2>Notes i esdeveniments del dia</h2>

      <div className="notes-section">
        {notes.length === 0 ? (
          <div className="empty-state">
            <p>No hi ha notes per aquest dia</p>
            <div className="add-first-note" onClick={() => document.querySelector('.note-input').focus()}>
              <span className="checkbox">☐</span>
              Afegir la primera nota
            </div>
          </div>
        ) : (
          <div className="notes-list">
            {notes.map(note => (
              <div key={note.id} className="note-item">
                <input
                  type="checkbox"
                  checked={note.completed}
                  onChange={() => toggleNoteCompletion(note.id)}
                  className="note-checkbox"
                />
                <span className={`note-content ${note.completed ? 'completed' : ''}`}>
                  {note.content}
                </span>
                <button 
                  onClick={() => deleteNote(note.id)} 
                  className="delete-note"
                  title="Eliminar nota"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="add-note-section">
          <input
            type="text"
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Afegeix una nova nota..."
            className="note-input"
          />
          <button onClick={addNote} className="add-note-btn" disabled={!newNote.trim()}>
            Afegir
          </button>
        </div>
      </div>

      <div className="day-summary">
        <h3>Resum del dia</h3>
        <p className="date-display">{dateFormatted}</p>
        
        <div className="summary-grid">
          <div className="summary-column">
            <h4>Notes</h4>
            <p className="count">{notes.length}</p>
          </div>
          <div className="summary-column">
            <h4>Completades</h4>
            <p className="count completed-count">
              {notes.filter(note => note.completed).length}
            </p>
          </div>
          <div className="summary-column">
            <h4>Pendents</h4>
            <p className="count pending-count">
              {notes.filter(note => !note.completed).length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DayDetail;