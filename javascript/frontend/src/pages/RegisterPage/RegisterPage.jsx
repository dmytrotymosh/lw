import { register, getProfile } from "../../api/user";
import { useState } from 'react';
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom";
import './RegisterPage.css';

function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordAgain, setPasswordAgain] = useState('');
  const [name, setName] = useState('');
  const [errors, setErrors] = useState([]);
  const { setUser } = useAuth();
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
    if (!passwordAgain.trim()) {
      validationErrors.push(
        'Password is required'
      );
    }
    if (!name.trim()) {
      validationErrors.push(
        'Name is required'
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
    setErrors([]);
    if (password.trim() != passwordAgain.trim()) {
      validationErrors.push('Паролі не співпадають!');
    }
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }
    try {
      const response = await register({
        email: email,
        password: password,
        name: name
      });
      console.log('Register response: ', response);
      localStorage.setItem('token', response.token);
      const profile = await getProfile();
      setUser(profile);
      console.log('Register completed!');
      navigate('/feed');
    } catch(error) {
      console.log(error);
      setErrors([
        'Register failed'
      ]);
    }
  }

  return (
    <div className="registerFormWrapper">
      <form className="registerForm" onSubmit={loginHandler}>
        <input
          type="text"
          placeholder="Ім'я"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
          }}
        />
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
          type="password"
          placeholder="Повторіть пароль"
          value={passwordAgain}
          onChange={(event) => {
            setPasswordAgain(event.target.value);
          }}
        />
        <input
          type="submit"
          value="Зареєструватися"
        />
        <Link style={{textAlign: "center"}} to={"/login"}>Маєте акаунт? Увійти</Link>
      </form>
      {
        errors.map((error, index) => (
          <div key={index}>
            {error}
          </div>
        ))
      }
    </div>
  );
}

export default RegisterPage;