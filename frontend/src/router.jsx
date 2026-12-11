import { createBrowserRouter, Navigate } from "react-router";

import { ProtectedRoute } from "./components/RouteGuards";

import App from "./App";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";

import BusinessDashboard from "./pages/business/BusinessDashboard";
import BusinessList from "./pages/business/BusinessList";
import BusinessOverview from "./pages/business/BusinessOverview";

import CashierDashboard, {
  CashierOverview,
} from "./pages/cashier/CashierDashboard";

import UserDashboard, { UserOverview } from "./pages/user/UserDashboard";

import {
  Purchases,
  Customers,
  Rewards,
  Rules,
  Messages,
  Billing,
} from "./pages/business/BusinessPages";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    element: <App />,
    children: [
      {
        path: "dashboard",
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
        children: [
          {
            index: true,
            element: <Navigate to="business/overview" replace />,
          },
          {
            path: "business",
            element: <BusinessDashboard />,
            children: [
              { path: "overview", element: <BusinessOverview /> },
              { path: "businesses", element: <BusinessList /> },
              { path: "purchases", element: <Purchases /> },
              { path: "customers", element: <Customers /> },
              { path: "rewards", element: <Rewards /> },
              { path: "rules", element: <Rules /> },
              { path: "messages", element: <Messages /> },
              { path: "billing", element: <Billing /> },
            ],
          },
          {
            path: "cashier",
            element: <CashierDashboard />,
            children: [{ index: true, element: <CashierOverview /> }],
          },
          {
            path: "user",
            element: <UserDashboard />,
            children: [{ index: true, element: <UserOverview /> }],
          },
        ],
      },
    ],
  },
]);

export default router;
