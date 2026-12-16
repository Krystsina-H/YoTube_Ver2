import { Button, Form, Input } from 'antd';
import { LoginRequest, getMeRequest } from '../api/authApi';
import { useDispatch, useSelector } from 'react-redux';
import { setUser } from '../RTK/slices/authSlice';

const LoginPage = () => {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.auth.user);

  const handleSubmit = async (val) => {
    try {
      const data = await LoginRequest(val.email, val.password);
      localStorage.setItem('token', data.access_token);
      console.log('Токен сохранён:', Boolean(localStorage.getItem('token')));
      const user = await getMeRequest();
      dispatch(setUser(user));
      console.log('Вошёл пользователь:', user.email);
    } catch (error) {
      console.log('Не удалось войти ', error.response?.status);
    }
  };

  return (
    <Form className="login-form" layout="vertical" size="large" onFinish={handleSubmit}>
      <h1>Вход</h1>
      {currentUser && (
        <div>
          <p>Ты вошла как {currentUser.email}</p>
        </div>
      )}
      <Form.Item
        label="Email"
        name="email"
        rules={[{ required: true, message: 'Введите Ваш email ' }]}
      >
        <Input placeholder="example@gmail.com" />
      </Form.Item>
      <Form.Item
        label="Пароль"
        name="password"
        rules={[{ required: true, message: 'Введите пароль' }]}
      >
        <Input.Password />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          Войти
        </Button>
      </Form.Item>
    </Form>
  );
};
export default LoginPage;
