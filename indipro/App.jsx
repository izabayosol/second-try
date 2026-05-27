import { Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from './api';
import Layout from './components/Layout.jsx';
import Login from './pages/Login.jsx';
import Classes from './pages/Classes.jsx';
import Students from './pages/Students.jsx';
import Attendances from './pages/Attendances.jsx';
import Reports from './pages/Reports.jsx';

function useSession() {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    api('/api/auth/me')
      .then((d) => setUser(d.user))
      .catch(() => setUser(null));
  }, []);

  return { user, setUser };
}

function Protected({ user, children }) {
  if (user === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <p className="text-slate-600">Loadingâ€¦</p>
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  const { user, setUser } = useSession();

  return (
    <Routes>
      <Route
        path="/login"
        element={
          user ? (
            <Navigate to="/classes" replace />
          ) : (
            <Login onLoggedIn={(u) => setUser(u)} loading={user === undefined} />
          )
        }
      />
      <Route
        path="/"
        element={
          <Protected user={user}>
            <Layout user={user} onLogout={() => setUser(null)} />
          </Protected>
        }
      >
        <Route index element={<Navigate to="/classes" replace />} />
        <Route path="classes" element={<Classes />} />
        <Route path="students" element={<Students />} />
        <Route path="attendances" element={<Attendances />} />
        <Route path="reports" element={<Reports />} />
      </Route>
      <Route path="*" element={<Navigate to="/classes" replace />} />
    </Routes>
  );
}
