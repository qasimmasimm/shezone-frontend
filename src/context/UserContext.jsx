import {
  createContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

export const UserContext = createContext({
  user: null,
  setUser: () => {},
  loading: true,
  logout: async () => false,
});

export default function UserProvider({ children }) {
  const API_URL = import.meta.env.VITE_API_URL;

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = useCallback(async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/v1/auth/me`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      if (!response.ok) {
        setUser(null);
        return;
      }

      const data = await response.json();

      setUser(data.admin || null);
    } catch (error) {
      console.error("Get user error:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [API_URL]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const logout = useCallback(async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/v1/auth/logout`,
        {
          method: "POST",
          credentials: "include",
        }
      );

      if (!response.ok) {
        return false;
      }

      setUser(null);
      return true;

    } catch (error) {
      console.error("Logout error:", error);
      return false;
    }
  }, [API_URL]);

  const value = useMemo(
    () => ({
      user,
      setUser,
      loading,
      logout,
      fetchUser,
    }),
    [user, loading, logout, fetchUser]
  );

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}
