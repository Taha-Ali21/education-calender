import React, { useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';
import './Calendar.css';

function Calendar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [notes, setNotes] = useState([]);
  const [logoutLoading, setLogoutLoading] = useState(false);

  const days = ['Dg', 'Dl', 'Dt', 'Dc', 'Dj', 'Dv', 'Ds'];

  useEffect(() => {
    const savedNotes = localStorage.getItem('notes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const generateCalendar = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const calendar = [];

    const prevMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
    const prevMonthDays = getDaysInMonth(prevMonth);
    
    for (let i = prevMonthDays - firstDay + 1; i <= prevMonthDays; i++) {
      calendar.push({ 
        day: i, 
        isCurrentMonth: false, 
        date: new Date(prevMonth.getFullYear(), prevMonth.getMonth(), i) 
      });
    }

    for (let i = 1; i <= daysInMonth; i++) {
      calendar.push({ 
        day: i, 
        isCurrentMonth: true, 
        date: new Date(currentDate.getFullYear(), currentDate.getMonth(), i) 
      });
    }

    const totalCells = 42;
    const nextMonthDays = totalCells - calendar.length;
    const nextMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
    
    for (let i = 1; i <= nextMonthDays; i++) {
      calendar.push({ 
        day: i, 
        isCurrentMonth: false, 
        date: new Date(nextMonth.getFullYear(), nextMonth.getMonth(), i) 
      });
    }

    return calendar;
  };

  const getNotesForDay = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return notes.filter(note => note.date === dateStr);
  };

  const handleDayClick = (day) => {
    if (day.isCurrentMonth) {
      const dateStr = day.date.toISOString().split('T')[0];
      navigate(`/day/${dateStr}`);
    }
  };

  const handleLogout = async () => {
    try {
      setLogoutLoading(true);
      await logout();
    } catch (error) {
      console.error('Error logging out:', error);
      alert('Error tancant sessió. Si us plau, torna a intentar-ho.');
    } finally {
      setLogoutLoading(false);
    }
  };

  const calendarDays = generateCalendar();

  return (
    <div className="calendar-container">
      <header className="calendar-header">
        <h1>PratCalendar</h1>
        <div className="user-info">
          <span>Hola, {currentUser?.displayName}</span>
          <button 
            onClick={handleLogout} 
            className="logout-btn"
            disabled={logoutLoading}
          >
            {logoutLoading ? 'Tancant...' : 'Tancar Sessió'}
          </button>
        </div>
      </header>

      <div className="calendar-navigation">
        <button 
          onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}
          className="nav-button"
        >
          &larr;
        </button>
        <h2>{currentDate.toLocaleString('ca-ES', { month: 'long', year: 'numeric' })}</h2>
        <button 
          onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}
          className="nav-button"
        >
          &rarr;
        </button>
      </div>

      <div className="calendar-grid">
        {days.map(day => (
          <div key={day} className="calendar-day-header">{day}</div>
        ))}
        {calendarDays.map((day, index) => {
          const dayNotes = getNotesForDay(day.date);
          const hasNotes = dayNotes.length > 0;
          
          return (
            <div
              key={index}
              className={`calendar-day ${day.isCurrentMonth ? 'current-month' : 'other-month'} ${day.date.toDateString() === new Date().toDateString() ? 'today' : ''} ${hasNotes ? 'has-notes' : ''}`}
              onClick={() => handleDayClick(day)}
            >
              <div className="day-number">{day.day}</div>
              {hasNotes && (
                <div className="notes-indicator">
                  {dayNotes.filter(note => !note.completed).length > 0 && (
                    <span className="pending-indicator"></span>
                  )}
                  {dayNotes.filter(note => note.completed).length > 0 && (
                    <span className="completed-indicator"></span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Calendar;