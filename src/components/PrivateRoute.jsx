import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router';
import Header from './Header';

const PrivateRoute = () => {
  const user = useSelector((state) => state.auth.user);
  return user ? (
    <>
      <Header />
      <Outlet />
    </>
  ) : (
    <Navigate to="/login" replace />
  );
};

export default PrivateRoute;
