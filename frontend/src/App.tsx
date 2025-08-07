import React, { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout.component";
import ProtectedRoute from "./auth/protectedRoute";
import { useMsal } from "@azure/msal-react";
import { isLoginExpired } from "./common/utils";
import { LOGIN_TIMESTAMP_KEY, LOGOUT_IN_PROGRESS } from "./common/constant";

const LandingPage = React.lazy(
  () => import("./components/landing/landing.component")
);

const AdminPage = React.lazy(() => import("./pages/admin/Admin.page"));

const Reports = React.lazy(() => import("./pages/reports/Reports.page"));
const Reconciliation = React.lazy(
  () => import("./pages/reconciliation/Reconciliation.page")
);
const ReportDetails = React.lazy(
  () => import("./pages/reportDetails/ReportDetails.page")
);
const NotFound = React.lazy(
  () => import("./components/notFound/NotFound.component")
);

const NotAuthorized = React.lazy(
  () => import("./components/notAuthorized/NotAuthorized.component")
);

function App() {
  const { instance } = useMsal();

  useEffect(() => {
    const checkExpiryAndLogout = async () => {
      const account = instance.getAllAccounts()[0];
      if (account && isLoginExpired()) {
        console.warn("[Session Timer] Logging out due to 10-hour expiry");
        sessionStorage.setItem(LOGOUT_IN_PROGRESS, "true");
        localStorage.removeItem(LOGIN_TIMESTAMP_KEY);
        instance.logoutRedirect({
          account: account,
          postLogoutRedirectUri: "/",
        });
      }
    };

    // Check every 1 minute
    const interval = setInterval(checkExpiryAndLogout, 60 * 1000);

    return () => clearInterval(interval);
  }, [instance]);
  return (
    <>
      <React.Suspense>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/portal"
            element={
              <ProtectedRoute allowedRoles={["Admin", "User"]}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route
              index
              element={
                <ProtectedRoute allowedRoles={["Admin", "User"]}>
                  <Reconciliation />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin"
              element={
                <ProtectedRoute allowedRoles={["Admin"]}>
                  <AdminPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="report/:id"
              element={
                <ProtectedRoute allowedRoles={["Admin", "User"]}>
                  <ReportDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="reports"
              element={
                <ProtectedRoute allowedRoles={["Admin", "User"]}>
                  <Reports />
                </ProtectedRoute>
              }
            />
          </Route>
          <Route path="*" element={<NotFound />} />
          <Route path="/not-authorized" element={<NotAuthorized />} />
        </Routes>
      </React.Suspense>
    </>
  );
}

export default App;
