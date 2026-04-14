import { Navigate } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { isAuthenticated } from "../utils/localStorage";

interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" />;
  }
  return <>{children}</>;
}
