/* eslint-disable react-refresh/only-export-components */
import { ChevronRight, LockKeyhole, Sparkles } from "lucide-react";
import { useShop } from "../context/ShopContext";
export const money = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
export function Eyebrow({ children }) {
  return (
    <p className="m-0 text-[11px] font-extrabold tracking-[2px] text-[#e86f3d]">
      {children}
    </p>
  );
}
export function PageHeading({ kicker, title, action }) {
  return (
    <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 pt-[10px] md:pt-[30px] ">
      {action}
      <div>
        <Eyebrow>{kicker}</Eyebrow>
        <h1 className="text-[22px] md:text-[28px] font-bold">
          {title}
        </h1>
      </div>
    </div>
  );
}
export function Button({
  children,
  onClick,
  disabled = false,
  variant = "dark",
  className = "",
}) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 border-0 bg-[#1d4b36] px-5 text-xs font-extrabold text-white disabled:opacity-50 ${
        variant === "outline"
          ? "border border-[#1d4b36] bg-transparent text-[#1d4b36]"
          : ""
      } ${className}`}
    >
      {children}
    </button>
  );
}
export function PriceSummary({ compact = false }) {
  const { mrp, productSavings, coupon, couponDiscount, delivery, total } =
    useShop();
  return (
    <aside className="border border-[#d9d6cc] bg-[#fffefa] p-7 shadow-[0_18px_50px_rgba(31,45,36,.09)]">
      <Eyebrow>
        {compact ? "ONE LAST LOOK" : "THE TOTALS, NO SURPRISES"}
      </Eyebrow>
      <h2 className="mb-6 mt-2 text-[26px]">
        {compact ? "Your order" : "Order summary"}
      </h2>
      <div className="grid gap-3 border-b border-[#d9d6cc] pb-5 text-xs">
        <div className="flex justify-between gap-4">
          <span>MRP total</span>
          <b>{money(mrp)}</b>
        </div>
        <div className="flex justify-between gap-4 text-[#1d4b36]">
          <span>Product savings</span>
          <b>− {money(productSavings)}</b>
        </div>
        {coupon && (
          <div className="flex justify-between gap-4 text-[#1d4b36]">
            <span>Coupon · {coupon.code}</span>
            <b>− {money(couponDiscount)}</b>
          </div>
        )}
        <div className="flex justify-between gap-4">
          <span>Delivery</span>
          <b>{delivery ? money(delivery) : <i>FREE</i>}</b>
        </div>
      </div>
      <div className="flex justify-between py-5 text-base font-extrabold">
        <span>Amount payable</span>
        <b>{money(total)}</b>
      </div>
      {!compact && (
        <div className="flex items-center gap-2 bg-[#e9efd1] p-3 text-[11px] font-bold text-[#1d4b36]">
          <Sparkles size={15} /> You’re saving{" "}
          {money(productSavings + couponDiscount)} on this order
        </div>
      )}
      <div className="mt-[18px] flex items-center justify-center gap-1.5 text-[10px] text-[#66736b]">
        <LockKeyhole size={14} /> Secure checkout · No hidden charges
      </div>
    </aside>
  );
}
export function LinkButton({ children, onClick }) {
  return (
    <button
      className="flex items-center gap-2 border-0 bg-transparent text-xs font-bold text-[#17211b]"
      onClick={onClick}
    >
      {children}
      <ChevronRight size={15} />
    </button>
  );
}
