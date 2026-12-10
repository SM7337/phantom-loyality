import { createBrowserRouter, Navigate } from "react-router";

import { GuestRoute, ProtectedRoute } from "./components/RouteGuards";

import App from "./App";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import LoyaltyHome from "./pages/LoyaltyHome";

// Workspace layouts
import BusinessDashboard from "./pages/business/BusinessDashboard";
import CashierDashboard, {
  CashierOverview,
} from "./pages/cashier/CashierDashboard";
import UserDashboard, { UserOverview } from "./pages/user/UserDashboard";

// Business pages
import BusinessList from "./pages/business/BusinessList";
import BusinessOverview from "./pages/business/BusinessOverview";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <LoyaltyHome />,
      },

      {
        path: "dashboard",
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
      },

      {
        path: "login",
        element: (
          <GuestRoute>
            <Login />
          </GuestRoute>
        ),
      },

      {
        path: "register",
        element: (
          <GuestRoute>
            <Register />
          </GuestRoute>
        ),
      },

      // BUSINESS WORKSPACE
      {
        path: "business",
        element: (
          <ProtectedRoute>
            <BusinessDashboard />
          </ProtectedRoute>
        ),
        children: [
          {
            index: true,
            element: <Navigate to="overview" replace />,
          },
          {
            path: "overview",
            element: <BusinessOverview />,
          },
          {
            path: "businesses",
            element: <BusinessList />,
          },
        ],
      },

      // CASHIER WORKSPACE
      {
        path: "cashier",
        element: (
          <ProtectedRoute>
            <CashierDashboard />
          </ProtectedRoute>
        ),
        children: [
          {
            index: true,
            element: <CashierOverview />,
          },
        ],
      },

      // USER WORKSPACE
      {
        path: "user",
        element: (
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        ),
        children: [
          {
            index: true,
            element: <UserOverview />,
          },
        ],
      },
    ],
  },
]);

export default router;
