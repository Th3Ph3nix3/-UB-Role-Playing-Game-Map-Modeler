import type { UserInfo } from "@components/context/UserInfoContext";

export function getUserInfoFromCookie(): UserInfo {
  const all = document.cookie
    .split("; ")
    .find((row) => row.startsWith("user_info="));

  if (!all) return null;

  const value = decodeURIComponent(all.split("=")[1] ?? "");
  const [pseudo, mail, id_userStr] = value.split("|");

  if (!pseudo || !mail || !id_userStr) return null;

  const id_user = Number(id_userStr);
  if (Number.isNaN(id_user)) return null;

  return { pseudo, mail, id_user };
}