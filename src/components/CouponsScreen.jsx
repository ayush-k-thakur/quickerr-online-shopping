
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  LockKeyhole,
  Sparkles,
  Tag,
  X,
  Gift,
  TicketPercent,
} from "lucide-react";

import { coupons } from "../data/products";
import { useShop } from "../context/ShopContext";
import { Eyebrow, money } from "./Primitives";

function CouponCard({ coupon, available, active, onApply }) {
  const [open, setOpen] = useState(false);

  const discount =
    coupon.kind === "flat"
      ? money(coupon.value)
      : `${coupon.value}%`;

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ${
        active
          ? "border-[#1d4b36] bg-[#f1f5e9] shadow-[0_5px_20px_rgba(29,75,54,.08)]"
          : "border-[#e5e1d7] bg-[#fffefa] hover:border-[#b8c8a9] hover:shadow-[0_5px_20px_rgba(29,75,54,.06)]"
      } ${!available ? "opacity-75" : ""}`}
    >
      <div className="grid grid-cols-[100px_minmax(0,1fr)] sm:grid-cols-[116px_minmax(0,1fr)]">
        {/* Discount block */}
        <div
          className={`relative flex min-h-[150px] flex-col items-center justify-center overflow-hidden ${
            available
              ? "bg-gradient-to-br from-[#dff17e] via-[#d7ef63] to-[#c5df53]"
              : "bg-[#e8e7df]"
          }`}
        >
          <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full border border-[#1d4b36]/10" />
          <div className="absolute -bottom-10 -left-8 h-20 w-20 rounded-full border border-[#1d4b36]/10" />

          <TicketPercent
            size={19}
            className="mb-2 text-[#1d4b36]/70"
          />

          <b className="text-[25px] font-black tracking-tight text-[#1d4b36] sm:text-[30px]">
            {discount}
          </b>

          <span className="mt-0.5 text-[9px] font-extrabold tracking-[2px] text-[#1d4b36]/70">
            OFF
          </span>

          <div className="absolute bottom-0 left-0 right-0 border-t border-dashed border-[#1d4b36]/20" />
        </div>

        {/* Coupon details */}
        <div className="min-w-0 p-3 sm:p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-dashed border-[#a6b797] bg-[#edf2e5] px-2 py-1 text-[9px] font-extrabold tracking-[1px] text-[#1d4b36] sm:text-[10px]">
              {coupon.code}
            </span>

            {active && (
              <span className="flex items-center gap-1 rounded-full bg-[#1d4b36] px-2 py-1 text-[8px] font-extrabold tracking-wide text-white">
                <Check size={10} />
                APPLIED
              </span>
            )}

            {!available && (
              <span className="flex items-center gap-1 rounded-full bg-[#eeece5] px-2 py-1 text-[8px] font-bold text-[#8a8d84]">
                <LockKeyhole size={9} />
                LOCKED
              </span>
            )}
          </div>

          <h3 className="mt-2 text-sm font-bold leading-tight text-[#17211b] sm:text-base">
            {coupon.title}
          </h3>

          <p className="mt-1 text-[10px] leading-4 text-[#788176] sm:text-xs">
            {coupon.description}
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[9px] text-[#8b9288] sm:text-[10px]">
              Min. spend {money(coupon.min)}
            </span>

            <button
              type="button"
              disabled={!available || active}
              onClick={() => onApply(coupon.code)}
              className={`flex min-h-8 cursor-pointer items-center gap-1 rounded-full px-3 text-[10px] font-extrabold transition ${
                active
                  ? "bg-[#dce8d0] text-[#1d4b36]"
                  : available
                    ? "bg-[#1d4b36] text-white hover:bg-[#286246]"
                    : "cursor-not-allowed bg-[#e9e8e1] text-[#92968c]"
              }`}
            >
              {active ? (
                <>
                  <Check size={12} />
                  Applied
                </>
              ) : available ? (
                <>
                  Apply
                  <ArrowRight size={12} />
                </>
              ) : (
                "Locked"
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Terms */}
      <div className="border-t border-[#eae7de] px-3 py-2.5 sm:px-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[9px] text-[#92998e] sm:text-[10px]">
            Expires {coupon.expires}
          </span>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="flex min-h-8 cursor-pointer items-center gap-1 text-[10px] font-bold text-[#66736b] transition hover:text-[#1d4b36]"
          >
            Terms
            <ChevronDown
              size={13}
              className={`transition-transform duration-300 ${
                open ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {open && (
          <p className="mt-2 border-t border-[#eae7de] pt-2 text-[10px] leading-5 text-[#788176]">
            Valid on eligible products only. Cannot be combined with another
            promotional code. Discount applies before delivery charges.
          </p>
        )}
      </div>
    </article>
  );
}

export default function CouponsModal({ onClose }) {
  const { subtotal, coupon, applyCoupon } = useShop();
  const [code, setCode] = useState("");

  const eligible = coupons.filter((c) => subtotal >= c.min);
  const locked = coupons.filter((c) => subtotal < c.min);

  const getDiscount = (item) =>
    Math.min(
      item.kind === "flat"
        ? item.value
        : (subtotal * item.value) / 100,
      item.cap ?? Infinity
    );

  const best = [...eligible].sort(
    (a, b) => getDiscount(b) - getDiscount(a)
  )[0];

  const submit = (event) => {
    event.preventDefault();

    if (applyCoupon(code.trim().toUpperCase())) {
      onClose();
    }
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
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#17211b]/65 p-0 backdrop-blur-[5px] animate-[fadeIn_.2s_ease-out] sm:items-center sm:p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="coupon-modal-title"
        className="flex max-h-[94dvh] w-full max-w-[900px] flex-col overflow-hidden rounded-t-[24px] border border-white/20 bg-[#f8f7f0] shadow-[0_25px_100px_rgba(0,0,0,.25)] sm:max-h-[90vh] sm:rounded-[24px]"
      >
        {/* Header */}
        <header className="relative shrink-0 overflow-hidden bg-gradient-to-br from-[#173c2b] via-[#1d4b36] to-[#285c42] px-5 py-5 text-white sm:px-7 sm:py-6">
          <div className="pointer-events-none absolute -right-10 -top-20 h-48 w-48 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-12 h-32 w-32 rounded-full bg-[#d7ef63]/10 blur-2xl" />

          <div className="relative flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="mb-3 flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#d7ef63] text-[#1d4b36]">
                  <Gift size={14} />
                </span>
                <span className="text-[9px] font-extrabold tracking-[1.8px] text-[#d7ef63]">
                  A LITTLE EXTRA LOVELY
                </span>
              </div>

              <h2
                id="coupon-modal-title"
                className="text-[clamp(25px,6vw,36px)] font-bold leading-tight tracking-[-1.3px]"
              >
                Good deals,
                <br className="sm:hidden" />
                <em className="font-serif font-normal italic text-[#d7ef63]">
                  {" "}good feels.
                </em>
              </h2>

              <p className="mt-2 text-[11px] leading-5 text-white/65 sm:text-xs">
                Find your offer. Save a little. Smile a little more.
              </p>
            </div>

            <button
              type="button"
              className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:rotate-90 hover:bg-white/20 sm:h-10 sm:w-10"
              onClick={onClose}
              aria-label="Close coupon offers"
            >
              <X size={17} />
            </button>
          </div>

          <div className="relative mt-5 flex items-center gap-2 border-t border-white/10 pt-3 text-[9px] text-white/55">
            <Sparkles size={12} className="text-[#d7ef63]" />
            Exclusive savings for your shopping bag
          </div>
        </header>

        {/* Scrollable content */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 md:p-7">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_250px]">

            {/* Left */}
            <div className="min-w-0">
              {/* Enter code */}
              <form
                className="mb-6 rounded-2xl border border-[#dce3ce] bg-gradient-to-br from-[#edf1df] to-[#e5ebd7] p-4 sm:p-5"
                onSubmit={submit}
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#fffefa]/80 text-[#1d4b36]">
                    <Tag size={17} />
                  </div>

                  <div>
                    <b className="text-xs font-bold text-[#1d4b36] sm:text-sm">
                      Have a promo code?
                    </b>
                    <p className="mt-0.5 text-[10px] text-[#788574]">
                      Enter your code and unlock savings.
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 overflow-hidden rounded-xl border border-[#d7ddc9] bg-[#fffefa] p-1">
                  <input
                    className="h-10 min-w-0 flex-1 bg-transparent px-2 text-xs font-bold uppercase tracking-wider text-[#17211b] outline-none placeholder:font-normal placeholder:tracking-normal placeholder:text-[#a4aa9e] sm:px-3"
                    value={code}
                    onChange={(e) =>
                      setCode(e.target.value.toUpperCase())
                    }
                    placeholder="ENTER CODE"
                    aria-label="Coupon code"
                  />

                  <button
                    type="submit"
                    disabled={!code.trim()}
                    className="min-h-10 shrink-0 cursor-pointer rounded-lg bg-[#1d4b36] px-3 text-[10px] font-extrabold text-white transition hover:bg-[#286246] disabled:cursor-not-allowed disabled:opacity-50 sm:px-5 sm:text-xs"
                  >
                    Apply code
                  </button>
                </div>
              </form>

              {/* Available coupons */}
              <div className="mb-4 flex items-end justify-between gap-3">
                <div>
                  <Eyebrow>MADE FOR YOUR BAG</Eyebrow>
                  <h2 className="mt-1 text-xl font-bold tracking-tight text-[#17211b] sm:text-2xl">
                    Available offers
                  </h2>
                </div>

                <span className="rounded-full bg-[#e9efd1] px-3 py-1.5 text-[9px] font-bold text-[#1d4b36]">
                  {eligible.length} READY TO USE
                </span>
              </div>

              {eligible.length > 0 ? (
                <div className="space-y-3">
                  {eligible.map((item) => (
                    <CouponCard
                      key={item.code}
                      coupon={item}
                      available
                      active={coupon?.code === item.code}
                      onApply={(value) => {
                        if (applyCoupon(value)) onClose();
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-[#d7d6c9] bg-[#fffefa] px-5 py-9 text-center">
                  <Gift
                    size={27}
                    className="mx-auto mb-3 text-[#a5ad98]"
                  />
                  <p className="text-sm font-bold text-[#344a3b]">
                    Your first offer is waiting.
                  </p>
                  <p className="mx-auto mt-1 max-w-[250px] text-[11px] leading-5 text-[#8a938b]">
                    Add a little more to your bag to unlock your available
                    discounts.
                  </p>
                </div>
              )}
            </div>

            {/* Recommended offer */}
            <aside className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#e7794c] via-[#dc7549] to-[#c65d38] p-5 text-white shadow-[0_10px_30px_rgba(199,93,56,.13)] lg:sticky lg:top-0">
              <div className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full border border-white/15" />
              <div className="pointer-events-none absolute -bottom-10 -left-8 h-32 w-32 rounded-full bg-white/10 blur-2xl" />

              <div className="relative">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
                  <Sparkles size={22} />
                </div>

                <span className="text-[9px] font-extrabold tracking-[1.7px] text-white/65">
                  OUR PICK FOR YOUR BAG
                </span>

                <h2 className="my-2 text-[30px] font-black tracking-tight sm:text-[34px]">
                  {best?.code || "A LITTLE TIP"}
                </h2>

                <div className="mb-4 h-px w-10 bg-white/40" />

                <p className="text-xs leading-6 text-white/85">
                  {best
                    ? `This offer saves you ${money(
                        getDiscount(best)
                      )} on your current bag.`
                    : "A little more in your bag could unlock your first special offer."}
                </p>

                {best && (
                  <div className="mt-5 rounded-xl border border-white/15 bg-white/10 p-3">
                    <span className="text-[9px] font-bold tracking-wider text-white/65">
                      YOUR POTENTIAL SAVING
                    </span>
                    <p className="mt-1 text-2xl font-extrabold">
                      {money(getDiscount(best))}
                    </p>
                  </div>
                )}

                <p className="mt-5 text-[9px] leading-4 text-white/55">
                  Offers cannot be combined. One coupon per order.
                </p>
              </div>
            </aside>
          </div>

          {/* Locked coupons */}
          {locked.length > 0 && (
            <section className="mt-8 border-t border-[#e4e1d8] pt-7">
              <div className="mb-4">
                <Eyebrow>MORE SAVINGS AHEAD</Eyebrow>
                <h2 className="mt-1 text-xl font-bold tracking-tight text-[#17211b] sm:text-2xl">
                  Not quite there
                  <em className="ml-2 font-serif font-normal text-[#1d4b36]">
                    — yet.
                  </em>
                </h2>
                <p className="mt-1 text-[11px] text-[#899188]">
                  Add more to your bag to unlock these offers.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {locked.map((item) => (
                  <CouponCard
                    key={item.code}
                    coupon={item}
                    available={false}
                    active={coupon?.code === item.code}
                    onApply={applyCoupon}
                  />
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Bottom bar */}
        <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-[#e5e2d8] bg-[#fffefa] px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <span className="block text-[9px] font-bold tracking-wider text-[#92998e]">
              YOUR CURRENT SAVINGS
            </span>
            <span className="text-xs font-extrabold text-[#1d4b36]">
              {coupon ? coupon.code : "No offer applied"}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex min-h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#1d4b36] px-5 text-xs font-bold text-white transition hover:bg-[#286246]"
          >
            Done
            <Check size={14} />
          </button>
        </footer>
      </section>
    </div>
  );
}
