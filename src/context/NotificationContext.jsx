import { createContext, useContext, useState, useCallback } from "react";

const NotificationContext = createContext(null);

const types = {
  success: "bg-green-600 text-white border-green-700",
  alert: "bg-amber-500 text-white border-amber-600",
  error: "bg-red-600 text-white border-red-700",
};

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  const add = useCallback((message, type = "success") => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 4000);
  }, []);

  const success = useCallback((msg) => add(msg, "success"), [add]);
  const alert = useCallback((msg) => add(msg, "alert"), [add]);
  const error = useCallback((msg) => add(msg, "error"), [add]);

  return (
    <NotificationContext.Provider value={{ success, alert, error }}>
      {children}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`pointer-events-auto px-4 py-3 rounded-lg shadow-lg border ${types[n.type]}`}
            role="alert"
          >
            {n.message}
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error("useNotification must be used within NotificationProvider");
  return ctx;
}
