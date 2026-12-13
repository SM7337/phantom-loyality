import { useAuth } from "../context/useAuth";
import { useEffect, useState, useCallback } from "react";
import { Outlet } from "react-router";

export default function Dashboard() {
  const { getUserData } = useAuth();

  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  const refreshUserData = useCallback(async () => {
    setIsLoading(true);

    try {
      const data = await getUserData();
      setUserData(data);
      return data;
    } finally {
      setIsLoading(false);
    }
  }, [getUserData]);

  console.log(userData);

  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      try {
        const data = await getUserData();

        if (!cancelled) {
          setUserData(data);
          setError(false);
        }
      } catch (error) {
        console.error("Failed to load user data:", error);

        if (!cancelled) {
          setError(true);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [getUserData]);

  if (error) {
    return (
      <div className="dashboard">
        <p>Unable to load your data. Please try again later.</p>
      </div>
    );
  }

  if (isLoading && !userData) {
    return <p>Loading...</p>;
  }

  return (
    <div className="dashboard">
      <Outlet context={{ userData, refreshUserData, isLoading }} />
    </div>
  );
}
