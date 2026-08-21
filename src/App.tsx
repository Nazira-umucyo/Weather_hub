import { useState } from 'react';
import Home from './component/navbar/home';
import Register from './component/auth/Register';
import Login from './component/auth/Login';
import { useAuth } from './context/AuthContext';
import './App.css';
import './component/auth/Auth.css';

function App() {
  const { currentUser, logout, isRegistering } = useAuth();
  const [showLogin, setShowLogin] = useState(true);
  const [justRegistered, setJustRegistered] = useState(false);

  if (!currentUser || isRegistering) {
    return (
      <div className="auth-page">
        {showLogin ? (
          <Login justRegistered={justRegistered} />
        ) : (
          <Register
            onSuccess={() => {
              setJustRegistered(true);
              setShowLogin(true);
            }}
          />
        )}

        <button
          className="auth-toggle-btn"
          onClick={() => {
            setShowLogin(!showLogin);
            setJustRegistered(false);
          }}
        >
          {showLogin ? "Don't have an account? Register" : 'Already have an account? Login'}
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="topbar">
        <div className="topbar-user">
          <span className="topbar-avatar">
            {(currentUser.displayName || currentUser.email || '?').charAt(0).toUpperCase()}
          </span>
          <span className="topbar-email">
            {currentUser.displayName || currentUser.email}
          </span>
        </div>
        <button className="topbar-logout-btn" onClick={logout}>Logout</button>
      </div>
      <Home />
    </div>
  );
}

export default App;