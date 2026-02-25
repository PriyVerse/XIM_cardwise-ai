import './App.css';
import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
} from 'react-router-dom';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Home from './pages/Home';

const getStoredAuth = () => {
  try {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    if (!token || !user) return { token: null, user: null };
    return { token, user: JSON.parse(user) };
  } catch {
    return { token: null, user: null };
  }
};

const App = () => {
  const [auth, setAuth] = React.useState(getStoredAuth);

  const handleAuthChange = (token, user) => {
    if (token && user) {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setAuth({ token, user });
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setAuth({ token: null, user: null });
    }
  };

  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
        <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
          <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
            <Link to="/" className="flex items-center gap-2">
              <span className="h-8 w-8 rounded-lg bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center text-sm font-semibold text-indigo-300">
                CW
              </span>
              <span className="font-semibold tracking-tight">CardWise AI</span>
            </Link>
            <nav className="flex items-center gap-3 text-sm">
              <Link
                to="/"
                className="px-2 py-1 rounded-md text-slate-300 hover:text-white"
              >
                Home
              </Link>
              {auth.token && (
                <Link
                  to="/dashboard"
                  className="px-2 py-1 rounded-md text-slate-300 hover:text-white"
                >
                  Dashboard
                </Link>
              )}
              {auth.token ? (
                <>
                  <span className="text-slate-400 hidden sm:inline">
                    {auth.user?.name}
                  </span>
                  <button
                    onClick={() => handleAuthChange(null, null)}
                    className="px-3 py-1 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="px-3 py-1 rounded-md text-slate-300 hover:text-white"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="px-3 py-1 rounded-md bg-indigo-500 hover:bg-indigo-400 text-white"
                  >
                    Register
                  </Link>
                </>
              )}
            </nav>
          </div>
        </header>

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={<Home isAuthenticated={!!auth.token} />}
            />
            <Route
              path="/login"
              element={
                auth.token ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <Login onAuth={handleAuthChange} />
                )
              }
            />
            <Route
              path="/register"
              element={
                auth.token ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <Register onAuth={handleAuthChange} />
                )
              }
            />
            <Route
              path="/dashboard"
              element={
                auth.token ? (
                  <Dashboard token={auth.token} user={auth.user} />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />
          </Routes>
        </main>

        <footer className="border-t border-slate-800 py-3 text-center text-xs text-slate-500">
          Built for quick experiments – CardWise AI
        </footer>
      </div>
    </Router>
  );
};

export default App;
