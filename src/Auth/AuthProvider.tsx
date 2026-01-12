import { useEffect, useState, useRef } from "react";
import { supabase } from "../lib/supabase";
import { AuthContext } from "./AuthContext";
import type { Session } from "@supabase/supabase-js";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [justLoggedIn, setJustLoggedIn] = useState(false);

  const previousSessionRef = useRef<Session | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
      previousSessionRef.current = data.session;
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      const prev = previousSessionRef.current;

      // 🔑 TRANSISI NULL → SESSION = LOGIN BARU
      if (!prev && newSession) {
        setJustLoggedIn(true);
      }

      // SESSION HILANG = LOGOUT
      if (prev && !newSession) {
        setJustLoggedIn(false);
      }

      previousSessionRef.current = newSession;
      setSession(newSession);
    });

    return () => subscription.unsubscribe();
  }, []);

   return (
    <AuthContext.Provider
      value={{
        session,
        user: session?.user ?? null,
        loading,
        justLoggedIn,
        clearJustLoggedIn: () => setJustLoggedIn(false),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
