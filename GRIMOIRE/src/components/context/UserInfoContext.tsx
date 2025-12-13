export type UserInfo = {
  pseudo: string;
  mail: string;
  id_user: number;
} | null;

import { createContext, useContext, useState, type ReactNode } from "react";

type UserContextValue = {
  user: UserInfo;
  setUser: (user: UserInfo) => void;
};

const UserContext = createContext<UserContextValue | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserInfo>(null);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return ctx;
};
