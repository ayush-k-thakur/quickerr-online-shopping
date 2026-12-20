import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Tag, X } from "lucide-react";
import { coupons } from "../data/products";
import { useShop } from "../context/ShopContext";
import { Eyebrow, money } from "./Primitives";
function CouponCard({ coupon, available, active, onApply }) {
  const [open, setOpen] = useState(false);
  return (
    <article
      className={`mb-3 grid grid-cols-[72px_minmax(0,1fr)] border border-[#d9d6cc] bg-[#fffefa] md:grid-cols-[120px_minmax(0,1fr)] ${available ? "" : "opacity-70"} ${
        active ? "border-[#1d4b36] shadow-[0_0_0_1px_#1d4b36]" : ""
      }`}
    >
      <div
        className={`flex flex-col items-center justify-center bg-[#d7ef63] ${available ? "" : "bg-[#deddd8]"}`}
      >
        <b className="text-[21px] font-bold md:text-[27px]">
          {coupon.kind === "flat" ? money(coupon.value) : `${coupon.value}%`}
        </b>
        <small className="text-[9px] tracking-[2px]">OFF</small>
      </div>
      <div className="p-[10px]">
        <div className="flex flex-col justify-between gap-5 md:flex-row">
          <div>
            <span className="inline-block border border-dashed border-[#1d4b36] px-2 py-1 text-[10px] font-extrabold tracking-[1px] text-[#1d4b36]">
              {coupon.code}
            </span>
            {active && (
              <span className="ml-2 text-[9px] font-extrabold text-[#1d4b36]">
                APPLIED ✓
              </span>
            )}
            <h3 className="mb-1 mt-2 text-sm md:text-lg font-bold">{coupon.title}</h3>
            <p className="m-0 text-xs text-[#66736b]">{coupon.description}</p>
          </div>
          <button
            className="flex min-h-1 items-center gap-1 border-0 bg-transparent text-[11px] font-extrabold text-[#1d4b36]"
            disabled={!available}
            onClick={() => onApply(coupon.code)}
          >
            {active ? "Applied" : available ? "Apply" : "Locked"}{" "}
            {available && <ArrowRight size={14} />}
          </button>
        </div>
        <div className="mt-3 flex flex-col gap-2 border-t border-[#d9d6cc] pt-3 text-[10px] text-[#66736b] sm:flex-row sm:justify-between">
          <span>
            {available
              ? `Min. order ${money(coupon.min)}`
              : `Add ${money(coupon.min)} eligible spend`}{" "}
            · Expires {coupon.expires}
          </span>
          <button
            className="flex items-center gap-1 border-0 bg-transparent text-[#66736b] sm:min-h-0"
            onClick={() => setOpen(!open)}
          >
            Terms <ChevronDown size={13} className={open ? "rotate-180" : ""} />
          </button>
        </div>
        {open && (
          <p className="mt-3 text-[11px] leading-[1.5] text-[#66736b]">
            Valid on eligible products only. Cannot be combined with another
            promotional code. Discount applies before delivery charges.
          </p>
        )}
      </div>
    </article>
  );
}
export default function CouponsModal({ onClose }) {
  const { subtotal, coupon, applyCoupon } = useShop(),
    [code, setCode] = useState("");
  const eligible = coupons.filter((c) => subtotal >= c.min),
    locked = coupons.filter((c) => subtotal < c.min);
  const best = [...eligible].sort(
    (a, b) =>
      Math.min(
        b.kind === "flat" ? b.value : (subtotal * b.value) / 100,
        b.cap ?? Infinity,
      ) -
      Math.min(
        a.kind === "flat" ? a.value : (subtotal * a.value) / 100,
        a.cap ?? Infinity,
      ),
  )[0];
  const submit = (e) => {
    e.preventDefault();
    if (applyCoupon(code)) onClose();
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17211b]/70 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="coupon-modal-title"
        className="flex max-h-[90vh] w-full max-w-[980px] flex-col overflow-hidden rounded-[22px] bg-[#f7f4ec] shadow-[0_28px_90px_rgba(23,33,27,.35)]"
      >
        <header className="flex items-start justify-between gap-6 bg-[#1d4b36] px-5 py-5 text-white md:px-7 md:py-6">
          <div>
            <p className="text-[9px] font-extrabold tracking-[1.8px] text-[#d7ef63]">
              A LITTLE EXTRA LOVELY
            </p>
            <h2
              id="coupon-modal-title"
              className="mt-2 text-[clamp(24px,8vw,28px)] font-bold leading-tight md:text-[34px]"
            >
              Good deals, <em className="font-serif italic">good feels.</em>
            </h2>
            <p className="mt-1 text-[12px] text-white/75">
              Pick your favourite offer or enter a code.
            </p>
          </div>
          <button
            type="button"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20"
            onClick={onClose}
            aria-label="Close coupon offers"
          >
            <X size={18} />
          </button>
        </header>

        <div className="overflow-y-auto p-5 md:p-7">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_260px]">
            <div>
              <form
                className="mb-6 flex flex-col gap-3 rounded-[14px] bg-[#e9efd1] p-4 md:flex-row md:items-center md:justify-between"
                onSubmit={submit}
              >
                <div className="flex items-center gap-3">
                  <Tag size={19} />
                  <div>
                    <b className="text-[13px]">Have a code already?</b>
                    <small className="mt-1 block text-[10px] text-[#66736b]">
                      Enter it here and we’ll do the maths.
                    </small>
                  </div>
                </div>
                <div className="flex min-w-0">
                  <input
                    className="h-[42px] min-w-0 w-full border-0 bg-white px-3 text-[12px] uppercase text-[#17211b] outline-none md:w-[150px]"
                    value={code}
                    onChange={(e) => setCode(e.target.value.toUpperCase())}
                    placeholder="ENTER CODE"
                    aria-label="Coupon code"
                  />
                  <button className="min-h-11 border-0 bg-[#d7ef63] px-4 text-[10px] font-extrabold text-[#17211b]">
                    Apply code
                  </button>
                </div>
              </form>
              <div className="mb-3 flex items-end justify-between">
                <h2 className="text-[22px] font-bold">Available for you</h2>
                <span className="text-[10px] text-[#66736b]">
                  {eligible.length} ready to use
                </span>
              </div>
              {eligible.length ? (
                eligible.map((c) => (
                  <CouponCard
                    key={c.code}
                    coupon={c}
                    available
                    active={coupon?.code === c.code}
                    onApply={(code) => {
                      if (applyCoupon(code)) onClose();
                    }}
                  />
                ))
              ) : (
                <p className="bg-[#fffefa] p-8 text-center text-[#66736b]">
                  Add a little more to your bag to unlock an offer.
                </p>
              )}
            </div>
            <aside className="h-fit rounded-[16px] bg-[#e86f3d] p-5 text-white md:sticky md:top-0">
              <div className="mb-4 text-[28px]">✳</div>
              <Eyebrow>OUR PICK FOR YOUR BAG</Eyebrow>
              <h2 className="my-2 text-[28px] font-bold">
                {best?.code || "A LITTLE TIP"}
              </h2>
              <p className="text-[12px] leading-[1.6]">
                {best
                  ? `Your best available saving is ${money(Math.min(best.kind === "flat" ? best.value : (subtotal * best.value) / 100, best.cap ?? Infinity))}.`
                  : "A little more in your bag unlocks your first offer."}
              </p>
              <small className="mt-4 block text-[9px] opacity-70">
                Offers cannot be combined. One coupon per order.
              </small>
            </aside>
          </div>
          {locked.length > 0 && (
            <section className="pt-7">
              <h2 className="text-[24px] font-bold">
                Not quite there{" "}
                <em className="font-serif text-[#1d4b36] italic">— yet.</em>
              </h2>
              <p className="mt-1 text-[12px] text-[#66736b]">
                A little more in your bag unlocks these offers.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                {locked.map((c) => (
                  <CouponCard
                    key={c.code}
                    coupon={c}
                    available={false}
                    onApply={applyCoupon}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </section>
    </div>
  );
}
