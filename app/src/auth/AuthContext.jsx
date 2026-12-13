import { useEffect, useMemo, useState } from "react";
import { supabase, supabaseConfigError } from "./supabase.js";
import { AuthContext } from "./authContext.js";

export function AuthProvider({ children }) {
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
    signOut: async () => {
      if (!supabase) {
        throw new Error("Authentication is not configured.");
      }

      const { error } = await supabase.auth.signOut();
      if (error) {
        throw error;
      }

      setUser(null);
    },
  }), [user, loading, sessionError]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
