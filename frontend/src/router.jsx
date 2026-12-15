import { createBrowserRouter, Navigate } from "react-router";

import { ProtectedRoute } from "./components/RouteGuards";

import App from "./App";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";

import BusinessDashboard from "./pages/business/BusinessDashboard";
import BusinessList from "./pages/business/BusinessList";
import BusinessOverview from "./pages/business/BusinessOverview";
import BusinessCashiers from "./pages/business/BusinessCashiers";
import BusinessCustomers from "./pages/business/BusinessCustomers";
import BusinessPurchases from "./pages/business/BusinessPurchases";
import BusinessRewards from "./pages/business/BusinessRewards";
import BusinessBilling from "./pages/business/BusinessBilling";
import BusinessRedeems from "./pages/business/BusinessRedeems";
import BusinessRules from "./pages/business/BusinessRules";
import BusinessMessages from "./pages/business/BusinessMessages";

import CashierDashboard from "./pages/cashier/CashierDashboard";
import CashierEmployers from "./pages/cashier/CashierEmployers";
import CashierPurchases from "./pages/cashier/CashierPurchases";
import CashierRedeemes from "./pages/cashier/CashierRedeems";

import UserDashboard from "./pages/user/UserDashboard";
import UserOverview from "./pages/user/UserOverview";
import UserMemberships from "./pages/user/UserMemberships";
import UserPurchases from "./pages/user/UserPurchases";
import UserRedeems from "./pages/user/UserRedeems";
import UserRewards from "./pages/user/UserRewards";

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
              {
                index: true,
                element: <Navigate to="overview" replace />,
              },
              { path: "overview", element: <BusinessOverview /> },
              { path: "businesses", element: <BusinessList /> },
              { path: "cashiers", element: <BusinessCashiers /> },
              { path: "purchases", element: <BusinessPurchases /> },
              { path: "customers", element: <BusinessCustomers /> },
              { path: "rewards", element: <BusinessRewards /> },
              { path: "redeems", element: <BusinessRedeems /> },
              { path: "rules", element: <BusinessRules /> },
              { path: "messages", element: <BusinessMessages /> },
              { path: "billing", element: <BusinessBilling /> },
            ],
          },
          {
            path: "cashier",
            element: <CashierDashboard />,
            children: [
              { index: true, element: <Navigate to="employers" replace /> },
              { path: "employers", element: <CashierEmployers /> },
              { path: "purchases", element: <CashierPurchases /> },
              { path: "redeems", element: <CashierRedeemes /> },
            ],
          },
          {
            path: "user",
            element: <UserDashboard />,
            children: [
              {
                index: true,
                element: <Navigate to="overview" replace />,
              },
              { path: "overview", element: <UserOverview /> },
              { path: "businesses", element: <UserMemberships /> },
              { path: "purchases", element: <UserPurchases /> },
              { path: "redeems", element: <UserRedeems /> },
              { path: "rewards", element: <UserRewards /> },
            ],
          },
        ],
      },
    ],
  },
]);

export default router;
