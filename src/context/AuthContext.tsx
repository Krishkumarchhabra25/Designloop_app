import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { IUser } from '../screens/auth/model/UserModel';
import auth from '@react-native-firebase/auth';
import { mapFirebaseUser } from '../screens/auth/auth_setup/authService';

type AuthContextType = {
  user: IUser | null;
  setUser: (u: IUser | null) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<IUser | null>(null);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(fUser => {
      if (fUser) setUser(mapFirebaseUser(fUser));
      else setUser(null);
    });
    return unsubscribe;
  }, []);

  return <AuthContext.Provider value={{ user, setUser }}>{children}</AuthContext.Provider>;
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
