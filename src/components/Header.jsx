import { NavLink } from 'react-router';
import { Button } from 'antd';
import { useDispatch } from 'react-redux';
import { clearUser } from '../RTK/slices/authSlice';

const Header = () => {
  const handleLogout = () => {
    localStorage.removeItem('token');
    dispatch(clearUser());
  };

  const dispatch = useDispatch();
  return (
    <header className="header">
      <nav className="navigation">
        <NavLink to="/">Поиск</NavLink>
        <NavLink to="/favorites">Избранное</NavLink>
      </nav>
      <Button type="link" onClick={handleLogout}>
        Выйти
      </Button>
    </header>
  );
};
export default Header;
