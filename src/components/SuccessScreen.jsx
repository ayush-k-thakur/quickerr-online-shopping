import { useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Download,
  Share2,
} from "lucide-react";
import { useShop } from "../context/ShopContext";
import { Button, Eyebrow, money } from "./Primitives";

const receiptText = (order) => {
  const date = order.date;
  const lines = [
    "QUICKEEE STORE · ORDER RECEIPT",
    `Order: ${order.id}`,
    `Placed: ${date.toLocaleString("en-IN")}`,
    `Payment: ${order.method}`,
    "",
    "ITEMS",
    ...order.items.map(
      (item) =>
        `${item.name} · ${item.variant} · Qty ${item.qty} · ${money(
          item.price * item.qty,
        )}`,
    ),
    "",
    `Total paid: ${money(order.amount)}`,
    "",
    "Made with ❤️ by Ayush",
  ];

  return lines.join("\n");
};

export default function SuccessScreen({ order, navigate }) {
  const { clear } = useShop(),
    start = () => {
      clear();
      navigate("shop");
    };
  const date = order.date;
  const summary = order.summary;
  const [receiptStatus, setReceiptStatus] = useState("");

  const downloadReceipt = () => {
    try {
      const blob = new Blob([receiptText(order)], {
        type: "text/plain;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `quickeee-receipt-${order.id}.txt`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setReceiptStatus("Receipt downloaded.");
    } catch (error) {
      console.error("Unable to download the receipt.", error);
      setReceiptStatus("The receipt could not be downloaded.");
    }
  };

  const shareReceipt = async () => {
    const text = receiptText(order);
    try {
      if (navigator.share) {
        await navigator.share({
          title: `Quickeee receipt ${order.id}`,
          text,
        });
        setReceiptStatus("Receipt shared.");
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        setReceiptStatus("Sharing is unavailable, so the receipt was copied.");
      } else {
        setReceiptStatus("Sharing is unavailable in this browser.");
      }
    } catch (error) {
      if (error?.name === "AbortError") {
        setReceiptStatus("Sharing cancelled.");
      } else {
        console.error("Unable to share the receipt.", error);
        setReceiptStatus("The receipt could not be shared.");
      }
    }
  };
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
        {summary && (
          <div className="grid gap-3 border-b border-[#d9d6cc] py-4 text-xs">
            <div className="flex justify-between gap-4">
              <span>MRP total</span>
              <b>{money(summary.mrp)}</b>
            </div>
            <div className="flex justify-between gap-4 text-[#1d4b36]">
              <span>Product savings</span>
              <b>− {money(summary.productSavings)}</b>
            </div>
            {summary.couponCode && (
              <div className="flex justify-between gap-4 text-[#1d4b36]">
                <span>Coupon · {summary.couponCode}</span>
                <b>− {money(summary.couponDiscount)}</b>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <span>Delivery</span>
              <b>{summary.delivery ? money(summary.delivery) : "FREE"}</b>
            </div>
          </div>
        )}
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
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={downloadReceipt}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1d4b36] px-5 text-xs font-bold text-[#1d4b36]"
        >
          <Download size={15} />
          Download receipt
        </button>
        <button
          type="button"
          onClick={shareReceipt}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1d4b36] px-5 text-xs font-bold text-[#1d4b36]"
        >
          <Share2 size={15} />
          Share receipt
        </button>
      </div>
      {receiptStatus && (
        <p role="status" className="mt-3 text-[11px] text-[#66736b]">
          {receiptStatus}
        </p>
      )}
      <p className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-[#66736b]">
        <CheckCircle2 size={15} /> A confirmation is on its way (in this demo,
        just good vibes).
      </p>
    </section>
  );
}
