import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import UnsubscribeModal from "../components/UnsubscribeModal";

const DetailRow = ({ label, value }) => (
  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
    <p className="font-general text-[10px] font-bold uppercase tracking-[0.18em] text-violet-300">
      {label}
    </p>
    <p className="mt-1 font-circular-web text-base text-white md:text-lg">{value || "—"}</p>
  </div>
);

const AccountPage = () => {
  const { session, isActive, openLogin, unsubscribe, clearSession } = useAuth();
  const navigate = useNavigate();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleConfirmUnsub = async () => {
    setError("");
    setLoading(true);
    try {
      const result = await unsubscribe();
      if (result.ok) {
        setConfirmOpen(false);
        setSuccessMsg(result.message || "Service Deactivated Successfully");
        setTimeout(() => navigate("/"), 1800);
      } else {
        setError(result.message || "Service Deactivation Failed");
      }
    } catch (err) {
      setError(err.message || "Service Deactivation Failed");
    } finally {
      setLoading(false);
    }
  };

  if (!isActive) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-5 pt-28 pb-20">
        <video
          src="/videos/hero-3.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 w-full max-w-md rounded-[2rem] border border-white/15 bg-black/70 p-8 text-center backdrop-blur-md">
          <h1 className="special-font text-4xl font-black uppercase text-blue-75">My Account</h1>
          <p className="mt-4 font-circular-web text-white/70">
            Please login with your mobile number to view subscription details.
          </p>
          <button
            type="button"
            onClick={openLogin}
            className="mt-6 rounded-full bg-violet-300 px-6 py-3 font-general text-xs font-bold uppercase text-black transition hover:scale-105"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="relative min-h-screen overflow-hidden bg-black pt-28 pb-20">
        <video
          src="/videos/hero-3.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="fixed inset-0 size-full object-cover"
        />
        <div className="fixed inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />

        <div className="container relative z-10 mx-auto max-w-3xl px-5 md:px-10">
          <p className="font-general text-xs font-bold uppercase tracking-[0.22em] text-violet-300">
            Subscription
          </p>
          <h1 className="mt-3 special-font text-4xl font-black uppercase text-blue-75 md:text-6xl">
            My Account
          </h1>
          <p className="mt-3 font-circular-web text-white/70">
            Your Game Rush activation details
          </p>

          {successMsg && (
            <div className="mt-6 rounded-2xl border border-green-400/40 bg-green-400/10 px-4 py-3 font-circular-web text-green-300">
              {successMsg}
            </div>
          )}

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <DetailRow label="Mobile Number" value={`+${session.msisdn}`} />
            <DetailRow label="Status" value="ACTIVE" />
            <DetailRow label="Activation Date" value={session.actDate} />
            <DetailRow label="Renewal Date" value={session.renewDate} />
            <DetailRow label="Price Point" value={session.pricePoint} />
            <DetailRow label="Validity (days)" value={session.validity} />
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/games"
              className="inline-flex items-center justify-center rounded-full bg-violet-300 px-6 py-3 font-general text-xs font-bold uppercase text-black transition hover:scale-105"
            >
              Play Games
            </Link>
            <button
              type="button"
              onClick={() => {
                setError("");
                setConfirmOpen(true);
              }}
              className="inline-flex items-center justify-center rounded-full border border-red-400/50 bg-red-400/15 px-6 py-3 font-general text-xs font-bold uppercase text-red-300 transition hover:bg-red-400/25"
            >
              Unsubscribe
            </button>
            <button
              type="button"
              onClick={() => {
                clearSession();
                navigate("/");
              }}
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 font-general text-xs font-bold uppercase text-white transition hover:bg-white/10"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <UnsubscribeModal
        open={confirmOpen}
        loading={loading}
        error={error}
        onCancel={() => !loading && setConfirmOpen(false)}
        onConfirm={handleConfirmUnsub}
      />
    </>
  );
};

export default AccountPage;
