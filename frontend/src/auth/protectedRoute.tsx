import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useIsAuthenticated } from "@azure/msal-react";
import { UserRole } from "../common/type";
import { msalInstance } from "./authConfig";
import LoadingBackdrop from "../components/loadingBackdrop/LoadingBackdrop.component";
import { LOGOUT_IN_PROGRESS } from "../common/constant";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: UserRole[]; // Array of roles that are allowed to access this route
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  allowedRoles,
}) => {
  const account = msalInstance.getAllAccounts()[0];
  const navigate = useNavigate();

  // Check if the user is authenticated and has the required role
  const isAuthenticated = useIsAuthenticated();

  const userRoles: UserRole[] = isAuthenticated
    ? (account?.idTokenClaims?.roles as UserRole[]) || []
    : [];

  const hasRequiredRole = userRoles.some((role) => allowedRoles.includes(role));

  useEffect(() => {
    if (sessionStorage.getItem(LOGOUT_IN_PROGRESS) === "true") {
      return;
    }
    if (!isAuthenticated || !account) {
      // Redirect to login if not authenticated
      navigate("/", { replace: true });
    } else if (!hasRequiredRole) {
      // Redirect to a "not authorized" page if the user does not have the required role
      navigate("/not-authorized", { replace: true });
    }
  }, [isAuthenticated, hasRequiredRole, allowedRoles, navigate, account]);

  if (sessionStorage.getItem(LOGOUT_IN_PROGRESS) === "true") {
    return <LoadingBackdrop open={true} message="Logging out..." />;
  }
  // If authenticated and authorized, render the children
  return isAuthenticated && hasRequiredRole ? <>{children}</> : null;
};

export default ProtectedRoute;
