import { login } from "../../api/user";
import { useState } from 'react';
import { getProfile } from "../../api/user";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';
import { Link } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const loginHandler = async (event) => {
    event.preventDefault();
    const validationErrors = [];
    if (!email.trim()) {
      validationErrors.push(
        'Email is required'
      );
    }
    if (!password.trim()) {
      validationErrors.push(
        'Password is required'
      );
    }
    // if (password.length < 8) {
    //   validationErrors.push(
    //     'Password must contain at least 8 characters'
    //   );
    // }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      validationErrors.push(
        'Invalid email'
      );
    }
    if (validationErrors.length > 0) {
      validationErrors.forEach(e => alert(e));
      return;
    }
    try {
      const response = await login({
        email,
        password
      });
      localStorage.setItem('token', response.token);
      const profile = await getProfile();
      setUser(profile);
      if (profile.isAdmin) {
        navigate('/categories');
      } else {
        navigate('/feed');
      }
    } catch(error) {
      console.log(error);
    }
  }

  return (
    <div className="loginFormWrapper">
      <form className="loginForm" onSubmit={loginHandler}>
        <input
          type="email"
          placeholder="Логін (email)"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
          }}
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
          }}
        />
        <input
          type="submit"
          value="Ввійти"
        />
        <Link style={{textAlign: "center"}} to={"/register"}>Не маєте акаунту? Зареєструватися</Link>
      </form>
    </div>
  );
}

export default LoginPage;