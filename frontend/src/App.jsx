import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashBoard';
import Header from './components/Header';
import { isLoggedIn, getUserRole } from './utils/auth';

function App() {
  const [auth, setAuth] = useState(() => ({
    isLoggedIn: isLoggedIn(),
    role: getUserRole()
  }));

  useEffect(() => {
    const updateAuth = () => {
      setAuth({
        isLoggedIn: isLoggedIn(),
        role: getUserRole()
      });
    };

    updateAuth();
    window.addEventListener('authChange', updateAuth);
    return () => window.removeEventListener('authChange', updateAuth);
  }, []);

  // Read token/role at render time so login navigation is not lost to a stale React state race
  const loggedIn = isLoggedIn();
  const role = getUserRole();

  return (
    <Router>
      {/* auth state is kept so Header re-renders on login/logout */}
      <Header key={`${auth.isLoggedIn}-${auth.role}`} />
      <Routes>
        <Route
          path="/"
          element={
            <Navigate
              to={loggedIn ? (role === 'ADMIN' ? '/admin' : '/dashboard') : '/login'}
              replace
            />
          }
        />
        <Route path="/login" element={loggedIn ? <Navigate to={role === 'ADMIN' ? '/admin' : '/dashboard'} replace /> : <Login />} />
        <Route path="/register" element={loggedIn ? <Navigate to={role === 'ADMIN' ? '/admin' : '/dashboard'} replace /> : <Register />} />
        <Route
          path="/dashboard"
          element={loggedIn && role === 'USER' ? <Dashboard /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/admin"
          element={loggedIn && role === 'ADMIN' ? <AdminDashboard /> : <Navigate to="/login" replace />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
