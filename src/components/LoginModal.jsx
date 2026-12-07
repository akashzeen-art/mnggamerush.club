import { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { TiLocationArrow } from "react-icons/ti";
import { COUNTRY_CODE } from "../config/api";

const LoginModal = ({ open, loading, error, onClose, onSubmit }) => {
  const [mobile, setMobile] = useState("");

  useEffect(() => {
    if (open) setMobile("");
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(mobile);
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-white/15 bg-black/85 p-6 shadow-[0_0_48px_rgba(87,36,255,0.35)] sm:p-7">
        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
          aria-label="Close"
        >
          <IoMdClose className="text-xl" />
        </button>

        <div className="text-center">
          <img src="/logo/GameRushlogo.png" alt="Game Rush" className="mx-auto h-14 w-auto md:h-16" />
          <p className="mt-4 font-circular-web text-base text-white/80 sm:text-lg">
            Enter your mobile number to continue playing.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6">
          <label className="mb-2 block font-general text-xs font-bold uppercase tracking-wide text-white">
            Mobile Number
          </label>
          <div className="flex overflow-hidden rounded-xl border border-white/20 bg-white/10">
            <span className="flex items-center border-r border-white/20 px-3 font-general text-sm font-bold text-violet-300">
              +{COUNTRY_CODE}
            </span>
            <input
              type="tel"
              inputMode="numeric"
              autoFocus
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 11))}
              placeholder="8012345678"
              required
              disabled={loading}
              className="w-full bg-transparent px-3 py-3 font-circular-web text-sm text-white placeholder-white/40 outline-none"
            />
          </div>

          {error && (
            <p className="mt-3 text-center font-general text-sm font-bold text-red-400">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading || mobile.length < 8}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-300 py-3.5 font-general text-sm font-bold uppercase tracking-wide text-black transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Checking..." : "Continue"}
            {!loading && <TiLocationArrow className="text-lg" />}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
