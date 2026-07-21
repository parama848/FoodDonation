// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import { Toaster } from "react-hot-toast";
// import { ThemeProvider } from "./context/ThemeContext";
// import { AuthProvider, useAuth } from "./context/AuthContext";
// import { NotificationProvider } from "./context/NotificationContext";
// import ProtectedRoute from "./routing/ProtectedRoute";
// import DonorRoute from "./routing/DonorRoute";
// import FoundationRoute from "./routing/FoundationRoute";
// import AdminRoute from "./routing/AdminRoute";
// import PublicLayout from "./layouts/PublicLayout";
// import DashboardLayout from "./layouts/DashboardLayout";

// // Public
// import Home from "./pages/public/Home";
// import About from "./pages/public/About";
// import Contact from "./pages/public/Contact";
// import Login from "./pages/public/Login";
// import Register from "./pages/public/Register";
// import NotFound from "./pages/public/NotFound";

// // Donor
// import DonorDashboard from "./pages/donor/Dashboard";
// import CreateDonation from "./pages/donor/CreateDonation";
// import MyDonations from "./pages/donor/MyDonations";
// import DonationDetails from "./pages/donor/DonationDetails";
// import DonationRequests from "./pages/donor/DonationRequests";
// import DonorProfile from "./pages/donor/Profile";
// import DonorNotifications from "./pages/donor/Notifications";

// // Foundation
// import FoundationDashboard from "./pages/foundation/Dashboard";
// import NearbyDonations from "./pages/foundation/NearbyDonations";
// import RequestHistory from "./pages/foundation/RequestHistory";

// // Admin
// import AdminDashboard from "./pages/admin/Dashboard";
// import AdminUsers from "./pages/admin/Users";
// import AdminDonations from "./pages/admin/Donations";
// import AdminFoundations from "./pages/admin/Foundations";
// import AdminAnalytics from "./pages/admin/Analytics";

// function RoleHome() {
//   const { user } = useAuth();
//   if (!user) return <Navigate to="/login" replace />;
//   if (user.role === "donor") return <Navigate to="/donor/dashboard" replace />;
//   if (user.role === "foundation") return <Navigate to="/foundation/dashboard" replace />;
//   if (user.role === "admin") return <Navigate to="/admin/dashboard" replace />;
//   return <Navigate to="/" replace />;
// }

// function AppRoutes() {
//   return (
//     <Routes>
//       <Route element={<PublicLayout />}>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//       </Route>

//       <Route path="/dashboard" element={<RoleHome />} />

//       <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
//         <Route path="/profile" element={<DonorProfile />} />
//         <Route path="/notifications" element={<DonorNotifications />} />
//       </Route>

//       <Route element={<DonorRoute><DashboardLayout /></DonorRoute>}>
//         <Route path="/donor/dashboard" element={<DonorDashboard />} />
//         <Route path="/donor/create-donation" element={<CreateDonation />} />
//         <Route path="/donor/my-donations" element={<MyDonations />} />
//         <Route path="/donor/donations/:id" element={<DonationDetails />} />
//         <Route path="/donor/requests" element={<DonationRequests />} />
//       </Route>

//       <Route element={<FoundationRoute><DashboardLayout /></FoundationRoute>}>
//         <Route path="/foundation/dashboard" element={<FoundationDashboard />} />
//         <Route path="/foundation/nearby" element={<NearbyDonations />} />
//         <Route path="/foundation/request-history" element={<RequestHistory />} />
//       </Route>

//       <Route element={<AdminRoute><DashboardLayout /></AdminRoute>}>
//         <Route path="/admin/dashboard" element={<AdminDashboard />} />
//         <Route path="/admin/users" element={<AdminUsers />} />
//         <Route path="/admin/foundations" element={<AdminFoundations />} />
//         <Route path="/admin/donations" element={<AdminDonations />} />
//         <Route path="/admin/analytics" element={<AdminAnalytics />} />
//       </Route>

//       <Route path="*" element={<PublicLayout />}>
//         <Route path="*" element={<NotFound />} />
//       </Route>
//     </Routes>
//   );
// }

// export default function App() {
//   return (
//     <ThemeProvider>
//       <BrowserRouter>
//         <AuthProvider>
//           <NotificationProvider>
//             <AppRoutes />
//             <Toaster
//               position="top-right"
//               toastOptions={{
//                 style: {
//                   background: "#111827",
//                   color: "#F8FAFC",
//                   border: "1px solid #334155",
//                   borderRadius: "12px",
//                   padding: "10px 14px",
//                   fontSize: "14px",
//                 },
//               }}
//             />
//           </NotificationProvider>
//         </AuthProvider>
//       </BrowserRouter>
//     </ThemeProvider>
//   );
// }

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { Toaster } from "react-hot-toast";

import { ThemeProvider } from "./context/ThemeContext";
import {
  AuthProvider,
  useAuth,
} from "./context/AuthContext";
import { NotificationProvider } from "./context/NotificationContext";

import ProtectedRoute from "./routing/ProtectedRoute";
import DonorRoute from "./routing/DonorRoute";
import FoundationRoute from "./routing/FoundationRoute";
import AdminRoute from "./routing/AdminRoute";

import PublicLayout from "./layouts/PublicLayout";
import DashboardLayout from "./layouts/DashboardLayout";

//
// Public pages
//

import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Contact from "./pages/public/Contact";
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";
import NotFound from "./pages/public/NotFound";

//
// Donor pages
//

import DonorDashboard from "./pages/donor/Dashboard";
import CreateDonation from "./pages/donor/CreateDonation";
import MyDonations from "./pages/donor/MyDonations";
import DonationDetails from "./pages/donor/DonationDetails";
import DonationRequests from "./pages/donor/DonationRequests";

//
// Shared profile + notifications
//

import Profile from "./pages/donor/Profile";
import Notifications from "./pages/donor/Notifications";

//
// Foundation pages
//

import FoundationDashboard from "./pages/foundation/Dashboard";
import NearbyDonations from "./pages/foundation/NearbyDonations";
import RequestHistory from "./pages/foundation/RequestHistory";

//
// Admin pages
//

import AdminDashboard from "./pages/admin/Dashboard";
import AdminUsers from "./pages/admin/Users";
import AdminDonations from "./pages/admin/Donations";
import AdminFoundations from "./pages/admin/Foundations";
import AdminAnalytics from "./pages/admin/Analytics";

function RoleHome() {
  const { user } = useAuth();

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  if (user.role === "donor") {
    return (
      <Navigate
        to="/donor/dashboard"
        replace
      />
    );
  }

  if (
    user.role ===
    "foundation"
  ) {
    return (
      <Navigate
        to="/foundation/dashboard"
        replace
      />
    );
  }

  if (user.role === "admin") {
    return (
      <Navigate
        to="/admin/dashboard"
        replace
      />
    );
  }

  return (
    <Navigate
      to="/login"
      replace
    />
  );
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}

      <Route
        element={<PublicLayout />}
      >
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />
      </Route>

      <Route
        path="/dashboard"
        element={<RoleHome />}
      />

      {/* Donor routes */}

      <Route
        element={
          <DonorRoute>
            <DashboardLayout />
          </DonorRoute>
        }
      >
        <Route
          path="/donor/dashboard"
          element={
            <DonorDashboard />
          }
        />

        <Route
          path="/donor/create-donation"
          element={
            <CreateDonation />
          }
        />

        <Route
          path="/donor/my-donations"
          element={
            <MyDonations />
          }
        />

        <Route
          path="/donor/donations/:id"
          element={
            <DonationDetails />
          }
        />

        <Route
          path="/donor/requests"
          element={
            <DonationRequests />
          }
        />

        <Route
          path="/donor/profile"
          element={<Profile />}
        />

        <Route
          path="/donor/notifications"
          element={
            <Notifications />
          }
        />
      </Route>

      {/* Foundation routes */}

      <Route
        element={
          <FoundationRoute>
            <DashboardLayout />
          </FoundationRoute>
        }
      >
        <Route
          path="/foundation/dashboard"
          element={
            <FoundationDashboard />
          }
        />

        <Route
          path="/foundation/nearby"
          element={
            <NearbyDonations />
          }
        />

        <Route
          path="/foundation/request-history"
          element={
            <RequestHistory />
          }
        />

        <Route
          path="/foundation/profile"
          element={<Profile />}
        />

        <Route
          path="/foundation/notifications"
          element={
            <Notifications />
          }
        />
      </Route>

      {/* Admin routes */}

      <Route
        element={
          <AdminRoute>
            <DashboardLayout />
          </AdminRoute>
        }
      >
        <Route
          path="/admin/dashboard"
          element={
            <AdminDashboard />
          }
        />

        <Route
          path="/admin/users"
          element={<AdminUsers />}
        />

        <Route
          path="/admin/foundations"
          element={
            <AdminFoundations />
          }
        />

        <Route
          path="/admin/donations"
          element={
            <AdminDonations />
          }
        />

        <Route
          path="/admin/analytics"
          element={
            <AdminAnalytics />
          }
        />

        <Route
          path="/admin/profile"
          element={<Profile />}
        />

        <Route
          path="/admin/notifications"
          element={
            <Notifications />
          }
        />
      </Route>

      {/* 404 */}

      <Route
        path="*"
        element={<PublicLayout />}
      >
        <Route
          path="*"
          element={<NotFound />}
        />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AuthProvider>
          <NotificationProvider>
            <AppRoutes />

            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  background:
                    "#111827",
                  color:
                    "#F8FAFC",
                  border:
                    "1px solid #334155",
                  borderRadius:
                    "12px",
                  padding:
                    "10px 14px",
                  fontSize:
                    "14px",
                },
              }}
            />
          </NotificationProvider>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}