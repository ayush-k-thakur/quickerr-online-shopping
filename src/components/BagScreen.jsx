
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  Tag,
  Trash2,
  Truck,
  ShoppingBag,
  Sparkles,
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
  const {
    bag,
    subtotal,
    delivery,
    coupon,
    changeQty,
    changeVariant,
    notify,
  } = useShop();

  const [couponOpen, setCouponOpen] = useState(false);

  const totalItems = bag.reduce((sum, item) => sum + item.qty, 0);
  const freeDeliveryTarget = 999;
  const deliveryProgress = Math.min(
    100,
    (subtotal / freeDeliveryTarget) * 100
  );

  if (!bag.length) {
    return (
      <main className="mx-auto flex min-h-[65vh] max-w-[1200px] items-center justify-center px-4 py-12 sm:px-6 md:py-20">
        <div className="relative w-full overflow-hidden rounded-[28px] border border-[#deded0] bg-gradient-to-br from-[#f8f6ed] via-[#f0f2e5] to-[#e2ebd5] px-5 py-14 text-center shadow-sm sm:px-10 sm:py-20">
          <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#d9e7bd]/60 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-[#eac5a8]/40 blur-3xl" />

          <div className="relative mx-auto mb-7 grid h-20 w-20 place-items-center rounded-full border border-[#d9d6cc] bg-[#fffefa]/80 shadow-sm">
            <ShoppingBag size={30} strokeWidth={1.4} className="text-[#1d4b36]" />
            <Sparkles
              size={16}
              className="absolute -right-1 top-1 text-[#e7794c]"
            />
          </div>

          <div className="relative">
            <Eyebrow>YOUR BAG IS WAITING</Eyebrow>

            <h1 className="mx-auto my-4 max-w-[650px] text-[clamp(36px,8vw,68px)] font-bold leading-[1.02] tracking-[-2.5px] text-[#17211b]">
              Nothing here,
              <br />
              <em className="font-serif font-normal text-[#1d4b36]">
                just yet.
              </em>
            </h1>

            <p className="mx-auto max-w-[360px] text-sm leading-6 text-[#66736b] sm:text-base">
              Your next favourite find is waiting to be discovered. Explore
              our collection and bring something lovely home.
            </p>

            <Button
              onClick={() => navigate("shop")}
              className="mt-8 cursor-pointer"
            >
              Explore the collection <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <>
      <main className="mx-auto max-w-[1240px] px-4 pb-24 sm:px-6 lg:px-8">
        {/* Page heading */}
        <PageHeading
          kicker="A FEW GOOD FINDS"
          title={
            <>
              Your bag{" "}
              <small className="align-middle text-[0.48em] font-medium text-[#8a938b]">
                ({totalItems})
              </small>
            </>
          }
          sub="A few things that make everyday a little better."
          action={
            <button
              className="flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-[#deded0] bg-[#fffefa]/70 px-3 text-[11px] font-bold text-[#1d4b36] transition hover:border-[#1d4b36] hover:bg-[#e9efd1] sm:px-4 sm:text-xs"
              onClick={() => navigate("shop")}
            >
              <ArrowLeft size={15} />
              Keep browsing
            </button>
          }
        />

        {/* Main layout */}
        <div className="mt-7 grid grid-cols-1 items-start gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_370px]">
          {/* Bag items */}
          <section className="min-w-0">
            <div className="mb-3 flex items-center justify-between border-b border-[#d9d6cc] pb-3">
              <span className="text-[10px] font-extrabold tracking-[1.8px] text-[#66736b]">
                YOUR SELECTION
              </span>
              <span className="text-xs text-[#8a938b]">
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </span>
            </div>

            <div className="divide-y divide-[#e4e1d7]">
              {bag.map((item) => (
                <article
                  key={item.id + item.variant}
                  className="group grid grid-cols-[88px_minmax(0,1fr)] gap-3 py-5 sm:grid-cols-[112px_minmax(0,1fr)_auto] sm:gap-5 sm:py-6"
                >
                  {/* Product image */}
                  <div className="relative overflow-hidden rounded-xl bg-[#eeece3]">
                    <img
                      className="aspect-[4/5] h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      src={item.image}
                      alt={item.name}
                    />
                  </div>

                  {/* Product details */}
                  <div className="flex min-w-0 flex-col items-start">
                    <span className="text-[9px] font-extrabold tracking-[1.5px] text-[#899188]">
                      {item.brand}
                    </span>

                    <h3 className="mb-2 mt-1.5 text-sm font-bold leading-snug text-[#17211b] sm:text-base md:text-lg">
                      {item.name}
                    </h3>

                    <label className="flex max-w-full flex-wrap items-center gap-1.5 text-[11px] text-[#7b847c] sm:text-xs">
                      {item.variantLabel}
                      <select
                        className="max-w-full cursor-pointer rounded-md border border-[#e1ded4] bg-[#f8f7f1] px-2 py-1.5 text-[11px] font-semibold text-[#344a3b] outline-none transition focus:border-[#1d4b36]"
                        value={item.variant}
                        onChange={(e) =>
                          changeVariant(
                            item.id,
                            item.variant,
                            e.target.value
                          )
                        }
                      >
                        {item.variants.map((variant) => (
                          <option key={variant} value={variant}>
                            {variant}
                          </option>
                        ))}
                      </select>
                    </label>

                    {/* Quantity controls */}
                    <div className="mt-auto flex items-center gap-2 pt-4">
                      <div className="flex h-9 items-center overflow-hidden rounded-full border border-[#deded0] bg-[#fffefa] sm:h-10">
                        <button
                          className="grid h-full w-8 cursor-pointer place-items-center text-[#66736b] transition hover:bg-[#e9efd1] sm:w-9"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            changeQty(
                              item.id,
                              item.variant,
                              item.qty - 1
                            )
                          }
                        >
                          <Minus size={13} />
                        </button>

                        <span className="min-w-5 text-center text-xs font-bold text-[#17211b]">
                          {item.qty}
                        </span>

                        <button
                          className="grid h-full w-8 cursor-pointer place-items-center text-[#66736b] transition hover:bg-[#e9efd1] sm:w-9"
                          aria-label="Increase quantity"
                          onClick={() =>
                            changeQty(
                              item.id,
                              item.variant,
                              item.qty + 1
                            )
                          }
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <button
                        className="flex min-h-9 cursor-pointer items-center gap-1 rounded-full px-2 text-[10px] font-semibold text-[#8a938b] transition hover:bg-[#f8e8df] hover:text-[#b34d35] sm:text-xs"
                        onClick={() => {
                          changeQty(item.id, item.variant, 0);
                          notify("Removed from bag");
                        }}
                      >
                        <Trash2 size={13} />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="col-span-2 flex items-center justify-between border-t border-[#eeece4] pt-3 sm:col-span-1 sm:min-w-[90px] sm:flex-col sm:items-end sm:justify-start sm:border-0 sm:pt-1">
                    <div className="text-right">
                      <p className="text-sm font-extrabold text-[#1d4b36] sm:text-base">
                        {money(item.price * item.qty)}
                      </p>
                      <del className="mt-1 block text-[10px] text-[#a0a69f] sm:text-xs">
                        {money(item.mrp * item.qty)}
                      </del>
                    </div>

                    <span className="text-[10px] text-[#8a938b] sm:mt-3">
                      Qty: {item.qty}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* Delivery progress */}
            <div className="mt-5 rounded-2xl border border-[#dce3c9] bg-gradient-to-r from-[#edf1df] to-[#e4edcf] p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#fffefa]/80 text-[#1d4b36]">
                  <Truck size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <b className="text-xs font-bold text-[#1d4b36] sm:text-sm">
                      {subtotal >= freeDeliveryTarget
                        ? "You've unlocked free delivery!"
                        : `Add ${money(
                            freeDeliveryTarget - subtotal
                          )} more for free delivery`}
                    </b>

                    <span className="text-[10px] font-bold text-[#1d4b36] sm:text-xs">
                      {delivery ? money(delivery) : "FREE"}
                    </span>
                  </div>

                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#1d4b36]/15">
                    <div
                      className="h-full rounded-full bg-[#1d4b36] transition-all duration-500"
                      style={{ width: `${deliveryProgress}%` }}
                    />
                  </div>

                  <p className="mt-2 text-[10px] text-[#75816f]">
                    {subtotal >= freeDeliveryTarget
                      ? "Your order qualifies for complimentary delivery."
                      : "You're getting closer to complimentary delivery."}
                  </p>
                </div>
              </div>
            </div>

            {/* Coupon */}
            <button
              className="mt-3 flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#e0ddd3] bg-gradient-to-r from-[#fffefa] to-[#f7f5ed] px-4 text-left transition hover:border-[#b6c4a8] hover:shadow-sm sm:px-5"
              onClick={() => setCouponOpen(true)}
            >
              <span className="flex min-w-0 items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#e9efd1] text-[#1d4b36]">
                  <Tag size={16} />
                </span>

                <span className="min-w-0">
                  <b className="block text-xs text-[#17211b] sm:text-sm">
                    {coupon ? `Applied: ${coupon.code}` : "Have a promo code?"}
                  </b>
                  <span className="mt-1 block text-[10px] text-[#8a938b]">
                    {coupon
                      ? "Your offer is applied to this order"
                      : "Explore available offers and save"}
                  </span>
                </span>
              </span>

              <span className="flex shrink-0 items-center gap-1 text-[10px] font-bold text-[#1d4b36] sm:text-xs">
                {coupon ? "Change" : "View offers"}
                <ArrowRight size={14} />
              </span>
            </button>
          </section>

          {/* Order summary */}
          <aside className="min-w-0 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-2xl border border-[#deded0] bg-gradient-to-br from-[#fffefa] to-[#f5f4eb] p-4 shadow-[0_8px_30px_rgba(29,75,54,0.05)] sm:p-5">
              <div className="mb-5 flex items-center justify-between border-b border-[#e5e2d8] pb-4">
                <div>
                  <Eyebrow>ALMOST YOURS</Eyebrow>
                  <h2 className="mt-1 text-xl font-bold tracking-tight text-[#17211b]">
                    Order summary
                  </h2>
                </div>

                <div className="grid h-10 w-10 place-items-center rounded-full bg-[#e9efd1] text-[#1d4b36]">
                  <ShoppingBag size={18} />
                </div>
              </div>

              <PriceSummary />

              <Button
                className="mt-5 w-full cursor-pointer"
                onClick={() => navigate("checkout")}
              >
                Continue to checkout <ArrowRight size={16} />
              </Button>

              <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-[#899188]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7c9b68]" />
                Secure checkout · Good things ahead
              </div>
            </div>

            <p className="mt-4 text-center text-[10px] leading-5 text-[#8a938b]">
              Need a little help? We're here to make shopping easy.
            </p>
          </aside>
        </div>
      </main>

      {couponOpen && (
        <CouponsModal onClose={() => setCouponOpen(false)} />
      )}
    </>
  );
}
