import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  Tag,
  Trash2,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { useShop } from "../context/ShopContext";
import CouponsModal from "./CouponsScreen";
import {
  Button,
  Eyebrow,
  money,
  PageHeading,
  PriceSummary,
} from "./Primitives";
export default function BagScreen({ navigate }) {
  const { bag, subtotal, delivery, coupon, changeQty, changeVariant, notify } =
    useShop();
  const [couponOpen, setCouponOpen] = useState(false);
  if (!bag.length)
    return (
      <div className="min-h-[510px] md:min-h-[580px] border border-dashed border-[#d9d6cc] bg-[#fffefa]/50 px-4 text-center sm:px-10">
        <div className="flex min-h-[130px] flex-col items-center justify-center">
          {" "}
          <span>✳</span>{" "}
        </div>
        <Eyebrow>NOTHING IN HERE. YET.</Eyebrow>
        <h1 className="my-3 text-[clamp(44px,13vw,52px)] font-bold leading-none tracking-[-3px] md:text-[78px] md:tracking-[-4px]">
          Your bag is taking
          <br />
          <em className="font-serif text-[#1d4b36] italic">a little breather.</em>
        </h1>
        <p className="text-[#66736b]">Go find something lovely. We’ll keep your spot.</p>
        <Button onClick={() => navigate("shop")} className="mt-6  cursor-pointer">
          Explore the collection <ArrowRight size={16} />
        </Button>
      </div>
    );
  return (
    <>
      <PageHeading
        kicker="THE GOOD CHOICES"
        title={
          <>
            Your bag <small>({bag.reduce((s, x) => s + x.qty, 0)})</small>
          </>
        }
        sub="A few things that make everyday a little better."
        action={
          <button className="flex items-center gap-2 border-0 bg-transparent text-xs font-bold text-[#17211b]" onClick={() => navigate("shop")}>
            <ArrowLeft size={16} /> Keep browsing
          </button>
        }
      />
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-4 pb-[120px] pt-5 md:grid-cols-[1fr_360px] md:px-6">
        <div className="border-t border-[#d9d6cc]">
          {bag.map((item) => (
            <article className="grid grid-cols-[90px_minmax(0,1fr)] gap-5 border-b border-[#d9d6cc] py-6 md:grid-cols-[120px_1fr_auto]" key={item.id + item.variant}>
              <img className="h-[110px] w-[90px] object-cover md:h-[140px] md:w-[120px]" src={item.image} alt={item.name} />
              <div className="flex flex-col items-start">
                <span className="text-[9px] font-extrabold tracking-[1.5px] text-[#66736b]">{item.brand}</span>
                <h3 className="my-2 mb-3 text-xl font-bold">{item.name}</h3>
                <label className="flex max-w-full flex-col items-start gap-1 text-xs text-[#66736b] sm:flex-row sm:items-center">
                  {item.variantLabel}{" "}
                  <select
                    className="max-w-full border-0 border-b border-[#d9d6cc] bg-transparent text-xs sm:ml-2"
                    value={item.variant}
                    onChange={(e) =>
                      changeVariant(item.id, item.variant, e.target.value)
                    }
                  >
                    {item.variants.map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </label>
                <div className="mt-auto flex items-center gap-3 border border-[#d9d6cc] bg-[#fffefa]">
                  <button
                    className="grid h-11 w-11 place-items-center border-0 bg-transparent"
                    aria-label="Decrease quantity"
                    onClick={() =>
                      changeQty(item.id, item.variant, item.qty - 1)
                    }
                  >
                    <Minus size={13} />
                  </button>
                  <b>{item.qty}</b>
                  <button
                    className="grid h-11 w-11 place-items-center border-0 bg-transparent"
                    aria-label="Increase quantity"
                    onClick={() =>
                      changeQty(item.id, item.variant, item.qty + 1)
                    }
                  >
                    <Plus size={13} />
                  </button>
                </div>
              </div>
              <div className="col-span-2 flex flex-row items-center justify-between gap-1 md:col-span-1 md:flex-col md:items-end">
                <b>{money(item.price * item.qty)}</b>
                <del className="text-xs text-[#969c97]">{money(item.mrp * item.qty)}</del>
                <button
                  className="flex min-h-11 items-center gap-1 border-0 bg-transparent text-[11px] text-[#66736b]"
                  onClick={() => {
                    changeQty(item.id, item.variant, 0);
                    notify("Removed from bag");
                  }}
                >
                  <Trash2 size={14} /> Remove
                </button>
              </div>
            </article>
          ))}
          <div className="mt-5 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 bg-[#e9efd1] p-[18px]">
            <Truck size={18} />
            <div>
              <b className="text-xs font-bold">
                {subtotal >= 999
                  ? "You unlocked free delivery!"
                  : `Add ${money(999 - subtotal)} more for free delivery`}
              </b>
              <div className="mt-2 h-1 bg-[#1d4b36]/15">
                <i
                  className="block h-full bg-[#1d4b36]"
                  style={{ width: `${Math.min(100, (subtotal / 999) * 100)}%` }}
                />
              </div>
            </div>
            <span>{delivery ? money(delivery) : "FREE"}</span>
          </div>
          <button className="mt-3 cursor-pointer flex min-h-[62px] w-full items-center justify-between border border-[#d9d6cc] bg-[#fffefa] px-[18px] text-xs font-bold" onClick={() => setCouponOpen(true)}>
            <span className="flex items-center gap-2">
              <Tag size={17} />
              {coupon ? `Applied: ${coupon.code}` : "Have a promo code?"}
            </span>
            <span className="flex items-center gap-2">
              {coupon ? "Change offer" : "View offers"} <ArrowRight size={15} />
            </span>
          </button>
        </div>
        <div>
          <PriceSummary />
          <Button className="mt-[18px] w-full cursor-pointer" onClick={() => navigate("checkout")}>
            Continue to checkout <ArrowRight size={16} />
          </Button>
        </div>
      </div>
      {couponOpen && <CouponsModal onClose={() => setCouponOpen(false)} />}
    </>
  );
}
