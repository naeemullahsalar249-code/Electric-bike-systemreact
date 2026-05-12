import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface EbikeUser {
  name: string;
  email: string;
  role: 'user' | 'admin';
}

interface AuthContextType {
  user: EbikeUser | null;
  login: (user: EbikeUser) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<EbikeUser | null>(() => {
    const stored = localStorage.getItem('ebike_user');
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('ebike_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('ebike_user');
    }
  }, [user]);

  const login = (userData: EbikeUser) => setUser(userData);
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
