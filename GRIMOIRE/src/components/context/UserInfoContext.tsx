import { createContext, useContext, useEffect, useState } from "react";
import { getUserInfoFromCookie } from "@components/utils/cookies";

export type UserInfo = { pseudo: string; mail: string; id_user: number } | null;

const UserInfoContext = createContext<UserInfo>(null);

export const UserInfoProvider = ({ children }: { children: React.ReactNode }) => {
  const [userInfo, setUserInfo] = useState<UserInfo>(null);

  useEffect(() => {
    setUserInfo(getUserInfoFromCookie());
  }, []);

  return (
    <UserInfoContext.Provider value={userInfo}>
      {children}
    </UserInfoContext.Provider>
  );
};

export const useUserInfo = () => useContext(UserInfoContext);
