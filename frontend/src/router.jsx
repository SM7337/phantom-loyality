import { createBrowserRouter, Navigate } from "react-router";

import { GuestRoute, ProtectedRoute } from "./components/RouteGuards";

import App from "./App";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";

// Workspace layouts
import BusinessDashboard from "./pages/business/BusinessDashboard";
import CashierDashboard, {
  CashierOverview,
} from "./pages/cashier/CashierDashboard";
import UserDashboard, { UserOverview } from "./pages/user/UserDashboard";

// Business pages
import BusinessList from "./pages/business/BusinessList";
import BusinessOverview from "./pages/business/BusinessOverview";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <App />,
//     children: [
//       {
//         index: true,
//         element: <LoyaltyHome />,
//       },

//       {
//         path: "dashboard",
//         element: (
//           <ProtectedRoute>
//             <Dashboard />
//           </ProtectedRoute>
//         ),
//       },

//       {
//         path: "login",
//         element: (
//           <GuestRoute>
//             <Login />
//           </GuestRoute>
//         ),
//       },

//       {
//         path: "register",
//         element: (
//           <GuestRoute>
//             <Register />
//           </GuestRoute>
//         ),
//       },

//       // BUSINESS WORKSPACE
//       {
//         path: "business",
//         element: (
//           <ProtectedRoute>
//             <BusinessDashboard />
//           </ProtectedRoute>
//         ),
//         children: [
//           {
//             index: true,
//             element: <Navigate to="overview" replace />,
//           },
//           {
//             path: "overview",
//             element: <BusinessOverview />,
//           },
//           {
//             path: "businesses",
//             element: <BusinessList />,
//           },
//         ],
//       },

//       // CASHIER WORKSPACE
//       {
//         path: "cashier",
//         element: (
//           <ProtectedRoute>
//             <CashierDashboard />
//           </ProtectedRoute>
//         ),
//         children: [
//           {
//             index: true,
//             element: <CashierOverview />,
//           },
//         ],
//       },

//       // USER WORKSPACE
//       {
//         path: "user",
//         element: (
//           <ProtectedRoute>
//             <UserDashboard />
//           </ProtectedRoute>
//         ),
//         children: [
//           {
//             index: true,
//             element: <UserOverview />,
//           },
//         ],
//       },
//     ],
//   },
// ]);

const router = createBrowserRouter([
  { path: "/", element: <Home /> }, // homepage on its own
  {
    element: <App />, // remove path: "/" here
    children: [
      // remove the { index: true, element: <LoyaltyHome /> } entry
      // keep everything else exactly as it is
    ],
  },
]);

export default router;
