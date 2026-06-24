import { useAuth } from "../../contexts/AuthContext"
import { Link, useNavigate } from "react-router-dom";
import './NavigationBar.css';

function NavigationBar() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  if (loading) {
    return (
      <div>Loading...</div>
    )
  }
  if (!user) {
    navigate('/login');
  }
  if (user.isAdmin) {
    return (
      <nav>
        <Link className="navItem" to="/categories">Категорії</Link>
        <Link className="navItem" onClick={() => logout()} >Вийти</Link>
      </nav>
    )
  } else {
    return (
      <nav>
        <Link className="navItem" to="/feed">Стрічка</Link>
        {user && <Link className="navItem" to="/profile">Профіль</Link>}
        { user ?
          <Link className="navItem" onClick={() => logout()} >Вийти</Link> :
          <Link className="navItem" to='/login'>Увійти</Link>
        }
      </nav>
    )
  }
}

export default NavigationBar;