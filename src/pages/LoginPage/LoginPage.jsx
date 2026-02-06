import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './LoginPage.module.css';

function LoginPage() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let role = 'guest';
      
      if (login === 'okseiadmin' && password === 'asd99vyt') {
        role = 'admin';
      } else if (login === '786712' && password === 'qwe42cvv') {
        role = 'owner';
      }
      
      authLogin(role);
      localStorage.setItem('username', login);
      
      console.log('Login successful. Role:', role);
      
      navigate('/home');
      
    } catch (err) {
      console.error('Login error:', err);
      setError('Ошибка входа');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginBox}>
        <h1 className={styles.title}>Вход в систему</h1>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="login">Логин:</label>
            <input
              type="text"
              id="login"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              required
              className={styles.input}
              placeholder="Введите логин"
            />
          </div>
          <div className={styles.inputGroup}>
            <label htmlFor="password">Пароль:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={styles.input}
              placeholder="Введите пароль"
            />
          </div>
          {error && <div className={styles.error}>{error}</div>}
          <button 
            type="submit" 
            className={styles.button}
            disabled={loading}
          >
            {loading ? 'Вход...' : 'Войти'}
          </button>
        </form>
        <div className={styles.hint}>
          <p><strong>Тестовые данные:</strong></p>
          <p>Админ: okseiadmin / asd99vyt</p>
          <p>Владелец: 786712 / qwe42cvv</p>
          <p>Гость: любые другие данные</p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;