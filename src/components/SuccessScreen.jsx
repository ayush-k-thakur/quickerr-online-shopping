import { Check, CheckCircle2, ArrowRight } from "lucide-react";
import { useShop } from "../context/ShopContext";
import { Button, Eyebrow, money } from "./Primitives";
export default function SuccessScreen({ order, navigate }) {
  const { clear } = useShop(),
    start = () => {
      clear();
      navigate("shop");
    };
  const date = order.date;
  return (
    <section className="mx-auto max-w-[760px] px-4 pb-[140px] text-center md:pt-10">
      <div className="text-[28px] tracking-[16px] text-[#e86f3d] right-[-6px] relative font-extrabold">
        ✳ <span className="text-[#1d4b36]">✦</span> ✳
      </div>
      <div className="mx-auto mb-5 mt-2 grid h-[76px] w-[76px] place-items-center rounded-full bg-[#d7ef63]">
        <Check size={34} />
      </div>
      <Eyebrow>THAT’S A WRAP</Eyebrow>
      <p className="mx-auto max-w-[500px] leading-[1.6] text-[#66736b]">
        Your order is confirmed. We’re getting your lovely finds ready.
      </p>
      <div className="my-5 border border-[#d9d6cc] bg-[#fffefa] p-[18px] text-left shadow-[0_18px_50px_rgba(31,45,36,.09)] md:p-6">
        <div className="flex flex-col gap-4 border-b border-dashed border-[#d9d6cc] pb-5 sm:flex-row sm:justify-between">
          <div>
            <small className="block text-[9px] tracking-[1px] text-[#66736b]">ORDER NUMBER</small>
            <b className="mt-1 block text-sm">{order.id}</b>
          </div>
          <div>
            <small className="block text-[9px] tracking-[1px] text-[#66736b]">AMOUNT PAID</small>
            <b className="mt-1 block text-sm">{money(order.amount)}</b>
          </div>
        </div>
        <div className="flex flex-col gap-1 border-b border-[#d9d6cc] py-3 text-xs sm:flex-row sm:justify-between">
          <span>Payment</span>
          <b className="break-words sm:text-right">{order.method}</b>
        </div>
        <div className="flex flex-col gap-1 border-b border-[#d9d6cc] py-3 text-xs sm:flex-row sm:justify-between">
          <span>Placed on</span>
          <b className="sm:text-right">
            {date.toLocaleString("en-IN", {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </b>
        </div>
        <div className="flex flex-col gap-1 border-b border-[#d9d6cc] py-3 text-xs sm:flex-row sm:justify-between">
          <span>Estimated delivery</span>
          <b className="sm:text-right">
            {new Date(date.getTime() + 5 * 86400000).toLocaleDateString(
              "en-IN",
              { day: "numeric", month: "short" },
            )}{" "}
            –{" "}
            {new Date(date.getTime() + 7 * 86400000).toLocaleDateString(
              "en-IN",
              { day: "numeric", month: "short", year: "numeric" },
            )}
          </b>
        </div>
        <div className="grid gap-3 py-[18px]">
          {order.items.map((x) => (
            <div className="grid grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-3" key={x.id + x.variant}>
              <img className="h-[55px] w-12 object-cover" src={x.image} alt="" />
              <span className="text-xs font-bold">
                {x.name}
                <small className="mt-1 block text-[#66736b] font-normal">
                  {x.variant} · Qty {x.qty}
                </small>
              </span>
              <b>{money(x.price * x.qty)}</b>
            </div>
          ))}
        </div>
        <div className="flex justify-between border-t-2 border-[#17211b] pt-4 text-base font-extrabold">
          <span>Total paid</span>
          <b>{money(order.amount)}</b>
        </div>
      </div>
      <Button onClick={start}>
        Continue shopping <ArrowRight size={16} />
      </Button>
      <p className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-[#66736b]">
        <CheckCircle2 size={15} /> A confirmation is on its way (in this demo,
        just good vibes).
      </p>
    </section>
  );
}
