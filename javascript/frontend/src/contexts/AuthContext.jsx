import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';
import {
  getProfile
} from '../api/user';

const AuthContext = createContext(null);

export function AuthProvider({
  children
}) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function loadUser() {
      const token = localStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const profile = await getProfile();
        setUser(profile);
      } catch(error) {
        console.log(error);
        localStorage.removeItem(
          'token'
        );
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    loadUser();
  }, []);
  const logout = () => {
    localStorage.removeItem(
      'token'
    );
    setUser(null);
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        logout,
        loading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}