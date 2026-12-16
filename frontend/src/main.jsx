import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router";
import router from "./router";
import { AuthProvider } from "./context/AuthProvider";
import { ApiRequestProvider } from "./context/ApiRequestProvider";
import { NotificationProvider } from "./context/NotificationProvider";
import "./index.css";
import "./themes/theme-lime.css";
import "./landing.css";
import "./dashboard.css";
import "./notification.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <NotificationProvider>
        <ApiRequestProvider>
          <RouterProvider router={router} />
        </ApiRequestProvider>
      </NotificationProvider>
    </AuthProvider>
  </React.StrictMode>,
);
