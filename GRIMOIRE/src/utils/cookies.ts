export function getUserInfoFromCookie() {
  const all = document.cookie.split("; ").find((row) =>
    row.startsWith("user_info=")
  );
  if (!all) return null;

  const value = decodeURIComponent(all.split("=")[1]);
  const [pseudo, mail] = value.split("|");
  return { pseudo, mail };
}