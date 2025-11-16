import { useContext } from "react";
import { AuthContext } from "@/contexts/AuthContext";

/**
 * Hook to use authentication context
 * 
 * Usage:
 * const { isAuthenticated, session, isLoading } = useAuth();
 * 
 * Returns:
 * - isLoading: boolean - Whether the auth state is being loaded
 * - session: AuthSession | null - Current user session
 * - isAuthenticated: boolean - Whether user is logged in
 * - refreshSession: () => Promise<void> - Refresh the session
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export default useAuth;
