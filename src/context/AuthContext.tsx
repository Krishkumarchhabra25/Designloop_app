// src/services/AuthContext.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { IUser } from '../screens/auth/model/UserModel';

type AuthContextType = {
  user: IUser | null;
  setUser: (u: IUser | null) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<IUser | null>(null);

  return <AuthContext.Provider value={{ user, setUser }}>{children}</AuthContext.Provider>;
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
