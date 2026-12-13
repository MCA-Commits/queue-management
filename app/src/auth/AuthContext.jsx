import { useEffect, useMemo, useState } from "react";
import { supabase, supabaseConfigError } from "./supabase.js";
import { AuthContext } from "./authContext.js";

export function AuthProvider({ children }) {
  const localAdminEnabled = import.meta.env.DEV;
  const localDemoEnabled = import.meta.env.DEV && !supabase;
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(supabase));
  const [sessionError, setSessionError] = useState("");

  useEffect(() => {
    if (!supabase) {
      return undefined;
    }

    let active = true;
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      },
    );

    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) {
        return;
      }

      if (error) {
        setSessionError(error.message);
      } else {
        setUser(data.session?.user ?? null);
      }

      setLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const value = useMemo(() => ({
    user,
    isAdmin: user?.app_metadata?.role === "admin",
    loading,
    configured: Boolean(supabase),
    localAdminEnabled,
    localDemoEnabled,
    configError: supabaseConfigError,
    sessionError,
    signIn: async (email, password) => {
      if (!supabase) {
        throw new Error("Authentication is not configured. Add the Supabase environment variables and restart the app.");
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw error;
      }

      setUser(data.user);
    },
    signInLocalDemo: (email) => {
      if (!localDemoEnabled) {
        throw new Error("Local demo sign-in is only available in development without Supabase configuration.");
      }

      const normalizedEmail = email.trim();
      if (!normalizedEmail) {
        throw new Error("Enter an email address to continue.");
      }

      setUser({
        id: `local-demo:${normalizedEmail}`,
        email: normalizedEmail,
        app_metadata: {},
        isLocalDemo: true,
      });
    },
    signInLocalAdmin: (username, password) => {
      if (!localAdminEnabled) {
        throw new Error("Local admin sign-in is only available in development.");
      }

      if (username !== "admin" || password !== "12345678") {
        throw new Error("Invalid username or password.");
      }

      setUser({
        id: "local-admin",
        email: "admin",
        app_metadata: { role: "admin" },
        isLocalAdmin: true,
      });
    },
    signOut: async () => {
      if (!supabase) {
        if (user?.isLocalDemo) {
          setUser(null);
          return;
        }

        throw new Error("Authentication is not configured.");
      }

      const { error } = await supabase.auth.signOut();
      if (error) {
        throw error;
      }

      setUser(null);
    },
  }), [user, loading, sessionError, localAdminEnabled, localDemoEnabled]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
