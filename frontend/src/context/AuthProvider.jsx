import { useEffect, useState } from "react";
import { AuthContext } from "./authContext";

async function api(path, body) {
  const res = await fetch(`/api/${path}`, {
    method: body === undefined ? "GET" : "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const err = new Error(data.error || "Request failed");
    err.id = data.id || "null";
    err.error = data.error || "null";
    throw err;
  }

  return data;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api("me")
      .then((d) => setUser(d.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) =>
    setUser((await api("auth/login", { email, password })).user);

  const signup = async (form) => setUser((await api("auth/signup", form)).user);

  const logout = async () => {
    await api("auth/logout", {});
    setUser(null);
  };

  const getUserData = async () => {
    const data = await api("userdata");
    return data;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
