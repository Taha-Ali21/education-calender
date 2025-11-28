import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const { loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      setError('');
      await loginWithGoogle();
      navigate('/calendar');
    } catch (error) {
      console.error('Error logging in:', error);
      setError('Error iniciant sessió. Si us plau, torna a intentar-ho.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h1>PratCalendar</h1>
      <p>El teu calendari acadèmic personalitzat</p>
      
      {error && <div className="error-message">{error}</div>}
      
      <button 
        onClick={handleGoogleLogin} 
        className="google-login-btn"
        disabled={loading}
      >
        {loading ? (
          <div className="loading-spinner"></div>
        ) : (
          <span className="checkbox">☐</span>
        )}
        {loading ? 'Iniciant sessió...' : 'Inicia sessió amb Google'}
      </button>
    </div>
  );
}

export default Login;