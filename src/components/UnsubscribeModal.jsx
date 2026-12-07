import { IoMdClose } from "react-icons/io";

const UnsubscribeModal = ({ open, loading, error, onCancel, onConfirm }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[130] flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-white/15 bg-black/90 p-6 shadow-[0_0_48px_rgba(87,36,255,0.35)] sm:p-7">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
          aria-label="Close"
        >
          <IoMdClose className="text-xl" />
        </button>

        <p className="font-general text-xs font-bold uppercase tracking-[0.22em] text-yellow-300">
          Confirm
        </p>
        <h2 className="mt-3 special-font text-3xl font-black uppercase text-blue-75">
          Unsubscribe?
        </h2>
        <p className="mt-4 font-circular-web text-base text-white/75">
          Are you sure you want to unsubscribe? You will lose access to Game Rush content.
        </p>

        {error && (
          <p className="mt-4 text-center font-general text-sm font-bold text-red-400">{error}</p>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="flex-1 rounded-xl border border-white/20 bg-white/5 py-3 font-general text-sm font-bold uppercase text-white transition hover:bg-white/10 disabled:opacity-50"
          >
            No
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 rounded-xl bg-red-400 py-3 font-general text-sm font-bold uppercase text-black transition hover:scale-[1.02] disabled:opacity-50"
          >
            {loading ? "Please wait..." : "Yes, Unsubscribe"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UnsubscribeModal;
