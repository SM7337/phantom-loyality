import { createBrowserRouter, Navigate } from "react-router";

import { ProtectedRoute } from "./components/RouteGuards";

import App from "./App";
import Home from "./pages/Home";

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

// Gotta change whole thing after adding other dashes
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
            <BusinessDashboard />
          </ProtectedRoute>
        ),
        children: [
          {
            index: true,
            element: <Navigate to="business/overview" replace />,
          },
          {
            path: "business/overview",
            element: <BusinessOverview />,
          },
          {
            path: "business/businesses",
            element: <BusinessList />,
          },
          {
            path: "business/purchases",
            element: <Purchases />,
          },
          {
            path: "business/customers",
            element: <Customers />,
          },
          {
            path: "business/rewards",
            element: <Rewards />,
          },
          {
            path: "business/rules",
            element: <Rules />,
          },
          {
            path: "business/messages",
            element: <Messages />,
          },
          {
            path: "business/billing",
            element: <Billing />,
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
