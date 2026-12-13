import { useCallback, useEffect, useRef, useState } from "react";
import NotificationContext from "./notificationContext";

export function NotificationProvider({ children }) {
  const [notification, setNotification] = useState(null);
  const [visible, setVisible] = useState(false);
  const nextId = useRef(0);

  const notify = useCallback((message) => {
    if (!message) return;
    setNotification({ id: nextId.current++, message });
  }, []);

  useEffect(() => {
    if (!notification) return undefined;

    const showId = setTimeout(() => setVisible(true), 0);
    const hideId = setTimeout(() => setVisible(false), 2800);

    return () => {
      clearTimeout(showId);
      clearTimeout(hideId);
    };
  }, [notification]);

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}
      <div
        className={`app-toast ${visible ? "show" : ""}`}
        role="status"
        aria-live="polite"
      >
        {notification?.message}
      </div>
    </NotificationContext.Provider>
  );
}
