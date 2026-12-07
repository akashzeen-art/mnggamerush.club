import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { toMsisdn } from "../config/api";
import { loginWithMsisdn, unsubscribeMsisdn } from "../services/authApi";
import LoginModal from "../components/LoginModal";

const SESSION_KEY = "gamerush_auth";

const AuthContext = createContext(null);

const readSession = () => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.status === "ACTIVE" && parsed?.msisdn) return parsed;
  } catch {
    /* ignore */
  }
  return null;
};

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(() => readSession());
  const [loginOpen, setLoginOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const isActive = session?.status === "ACTIVE";

  const persist = (next) => {
    setSession(next);
    if (next) localStorage.setItem(SESSION_KEY, JSON.stringify(next));
    else localStorage.removeItem(SESSION_KEY);
  };

  const clearSession = useCallback(() => {
    persist(null);
  }, []);

  const requireAccess = useCallback(
    (onGranted) => {
      if (session?.status === "ACTIVE") {
        onGranted?.();
        return;
      }
      setPendingAction(() => onGranted || null);
      setLoginError("");
      setLoginOpen(true);
    },
    [session]
  );

  const closeLogin = useCallback(() => {
    setLoginOpen(false);
    setPendingAction(null);
    setLoginError("");
  }, []);

  const submitLogin = useCallback(
    async (localNumber) => {
      setLoginError("");
      const msisdn = toMsisdn(localNumber);

      if (msisdn.length < 12 || msisdn.length > 15) {
        setLoginError("Please enter a valid Nigerian mobile number");
        return;
      }

      setLoginLoading(true);
      try {
        const result = await loginWithMsisdn(msisdn);

        if (result.status === "INACTIVE") {
          persist(null);
          if (result.redirectURL) {
            window.location.href = result.redirectURL;
            return;
          }
          setLoginError("Subscription inactive. Please subscribe to continue.");
          return;
        }

        persist(result);
        setLoginOpen(false);
        const action = pendingAction;
        setPendingAction(null);
        action?.();
      } catch (err) {
        setLoginError(err.message || "Unable to login. Please try again.");
      } finally {
        setLoginLoading(false);
      }
    },
    [pendingAction]
  );

  const unsubscribe = useCallback(async () => {
    if (!session?.msisdn) {
      return { ok: false, message: "No active session found" };
    }
    const result = await unsubscribeMsisdn(session.msisdn);
    if (result.ok) persist(null);
    return result;
  }, [session]);

  const value = useMemo(
    () => ({
      session,
      isActive,
      requireAccess,
      clearSession,
      unsubscribe,
      openLogin: () => {
        setLoginError("");
        setLoginOpen(true);
      },
    }),
    [session, isActive, requireAccess, clearSession, unsubscribe]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
      <LoginModal
        open={loginOpen}
        loading={loginLoading}
        error={loginError}
        onClose={closeLogin}
        onSubmit={submitLogin}
      />
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
