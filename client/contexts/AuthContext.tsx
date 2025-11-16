import React, { createContext, useContext, useEffect, useState } from "react";
import { getCurrentSession } from "@/lib/aws";

interface AuthSession {
  accessToken: string;
  idToken: string;
  refreshToken: string;
  expiresIn: number;
  userId: string;
}

interface AuthContextType {
  isLoading: boolean;
  session: AuthSession | null;
  isAuthenticated: boolean;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * AuthProvider component
 * 
 * Wraps your app to provide authentication context
 * Automatically reads session from AWS Cognito on mount
 * 
 * TODO: Connect to AWS Cognito for real authentication
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load session on mount
  useEffect(() => {
    const initSession = async () => {
      try {
        const currentSession = await getCurrentSession();
        setSession(currentSession);
      } catch (error) {
        console.error("Failed to load session:", error);
      } finally {
        setIsLoading(false);
      }
    };

    initSession();
  }, []);

  // Refresh session when it's about to expire
  useEffect(() => {
    if (!session) return;

    const expiresIn = session.expiresIn * 1000; // Convert to ms
    const refreshTime = expiresIn - 5 * 60 * 1000; // Refresh 5 minutes before expiry

    if (refreshTime <= 0) return;

    const timeout = setTimeout(() => {
      refreshSession();
    }, refreshTime);

    return () => clearTimeout(timeout);
  }, [session]);

  const refreshSession = async () => {
    if (!session) return;

    try {
      // TODO: Use refreshToken to get new session
      const newSession = await getCurrentSession();
      setSession(newSession);
    } catch (error) {
      console.error("Failed to refresh session:", error);
      setSession(null);
    }
  };

  const value: AuthContextType = {
    isLoading,
    session,
    isAuthenticated: !!session,
    refreshSession,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

/**
 * Hook to use auth context
 * 
 * Usage:
 * const { isAuthenticated, session, isLoading } = useAuth();
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

/**
 * Protected component wrapper
 * Redirects to login if not authenticated
 * 
 * Usage:
 * <ProtectedComponent fallback={<Redirect to="/login" />}>
 *   <AdminPanel />
 * </ProtectedComponent>
 */
export function ProtectedComponent({
  children,
  fallback,
  loading,
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  loading?: React.ReactNode;
}) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return loading || <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return fallback || null;
  }

  return children;
}
