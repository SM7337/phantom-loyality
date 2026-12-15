import { useEffect, useState } from "react";
import { AuthContext } from "./authContext";
import { apiFetch } from "./apiRequests";

async function api(method, path, body) {
  const res = await apiFetch(`/api/${path}`, {
    method: method,
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: method === "GET" ? undefined : JSON.stringify(body),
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
    api("GET", "auth/me")
      .then((d) => setUser(d.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) =>
    setUser((await api("POST", "auth/login", { email, password })).user);

  const signup = async (form) =>
    setUser((await api("POST", "auth/signup", form)).user);

  const logout = async () => {
    await api("POST", "auth/logout", {});
    setUser(null);
  };

  const newBusiness = async (name) => {
    return await api("POST", "user/business/create", { businessName: name });
  };

  const updateBusinessName = async (id, name) => {
    return await api("PATCH", "user/business/rename", {
      bid: id,
      newName: name,
    });
  };

  const getUserData = async () => {
    const data = await api("GET", "user/data", {});
    return data;
  };

  const updatePph = async (id, pph) => {
    return await api("PATCH", "user/business/pph", { id: id, pph: pph });
  };

  const createCashier = async (bid, username) => {
    return await api("POST", "user/business/newCashier", {
      bid: bid,
      username: username,
    });
  };

  const deleteCashier = async (cid) => {
    return await api("POST", "user/business/fireCashier", { cid });
  };

  const newPurchase = async (data) => {
    return await api("POST", "user/cashier/new", data);
  };

  const createReward = async (data) => {
    return await api("POST", "user/business/createReward", data);
  };

  const editReward = async (data) => {
    return await api("PATCH", "user/business/editReward", data);
  };

  const deleteReward = async (rid) => {
    return await api("POST", "user/business/deleteReward", { rid });
  };

  const claimReward = async (rid) => {
    return await api("POST", "user/customer/claimReward", { rid });
  };

  const acceptOrRejectRedeem = async (data) => {
    return await api("PATCH", "user/cashier/acceptOrRejectRedeem", data);
  };

  const optOutCustomer = async (data) => {
    return await api("POST", "user/business/optOut", data);
  };

  const sendCustomSms = async (data) => {
    return await api("POST", "user/business/customSms", data);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
        newBusiness,
        updateBusinessName,
        getUserData,
        updatePph,
        createCashier,
        deleteCashier,
        newPurchase,
        createReward,
        editReward,
        deleteReward,
        claimReward,
        acceptOrRejectRedeem,
        optOutCustomer,
        sendCustomSms,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
