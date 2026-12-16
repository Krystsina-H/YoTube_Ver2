import './App.css';
import LoginPage from './pages/LoginPage';
import SearchPage from './pages/SearchPage';
import FavoritesPage from './pages/FavoritesPage';
import { Routes, Route, Navigate } from 'react-router';
import PrivateRoute from './components/PrivateRoute';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getMeRequest } from './api/authApi';
import { setUser } from './RTK/slices/authSlice';

function App() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const restoreUser = async () => {
      try {
        if (localStorage.getItem('token')) {
          const user = await getMeRequest();
          dispatch(setUser(user));
        }
      } catch {
        localStorage.removeItem('token');
      } finally {
        setIsChecking(false);
      }
    };
    restoreUser();
  }, [dispatch]);

  if (isChecking) {
    return <p>Проверяем вход…</p>;
  }
  return (
    <Routes>
      <Route
        path="/login"
        element={user ? <Navigate to="/" replace /> : <LoginPage />}
      />
      <Route element={<PrivateRoute />}>
        <Route path="/" element={<SearchPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
