import { createBrowserRouter } from "react-router";
import LoginPage from "./pages/login";
import DashboardPage from "./pages/dashboard";
import UsersManagementPage from "./pages/users";
import ProvidersPage from "./pages/providers";
import DocumentVerificationPage from "./pages/verification";
import BookingsPage from "./pages/bookings";
import ReportsPage from "./pages/reports";
import SupportPage from "./pages/support";
import SettingsPage from "./pages/settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LoginPage,
  },
  {
    path: "/dashboard",
    Component: DashboardPage,
  },
  {
    path: "/users",
    Component: UsersManagementPage,
  },
  {
    path: "/providers",
    Component: ProvidersPage,
  },
  {
    path: "/verification",
    Component: DocumentVerificationPage,
  },
  {
    path: "/bookings",
    Component: BookingsPage,
  },
  {
    path: "/reports",
    Component: ReportsPage,
  },
  {
    path: "/support",
    Component: SupportPage,
  },
  {
    path: "/settings",
    Component: SettingsPage,
  },
  {
    path: "*",
    Component: LoginPage,
  },
]);