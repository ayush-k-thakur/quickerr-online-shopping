import { Check, Heart, Plus, ChevronDown } from "lucide-react";

import { useEffect, useRef, useState } from "react";
import { useShop } from "../context/ShopContext";
import { money } from "./Primitives";

export default function ProductCard({ product, onAdd }) {
  const { isWishlisted, toggleWishlist: toggleWishlistItem } = useShop();

  const [variant, setVariant] = useState(product.variants[0]);
  const [variantOpen, setVariantOpen] = useState(false);

  const liked = isWishlisted(product.id);

  const [heartMotion, setHeartMotion] = useState("remove");
  const [wishlistAnimation, setWishlistAnimation] = useState(0);

  const [bagAdded, setBagAdded] = useState(false);
  const [bagAnimation, setBagAnimation] = useState(0);

  const bagTimer = useRef(null);

  const off = product.mrp
    ? Math.round((1 - product.price / product.mrp) * 100)
    : 0;

  const saving = product.mrp - product.price;

  useEffect(() => {
    return () => {
      if (bagTimer.current) {
        window.clearTimeout(bagTimer.current);
      }
    };
  }, []);

  const handleWishlistToggle = () => {
    setHeartMotion(liked ? "remove" : "add");
    setWishlistAnimation((value) => value + 1);
    toggleWishlistItem(product);
  };

  const addToBag = () => {
    onAdd(product, variant);

    setBagAdded(true);
    setBagAnimation((value) => value + 1);

    if (bagTimer.current) {
      window.clearTimeout(bagTimer.current);
    }

    bagTimer.current = window.setTimeout(() => {
      setBagAdded(false);
    }, 900);
  };

  const selectVariant = (option) => {
    setVariant(option);
    setVariantOpen(false);
  };

  return (
    <article className="group flex h-full min-w-0 flex-col rounded-[20px] bg-gradient-to-br from-[#d7ef63] via-[#2f6b52] to-[#0f2f22] p-[1px] shadow-[0_8px_25px_rgba(29,75,54,.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(29,75,54,.16)] sm:rounded-[22px]">
      {/* Card inner container */}
      <div className="flex h-full flex-col rounded-[19px] bg-gradient-to-b from-[#fffefa] to-[#f1f5e8] p-2.5 sm:rounded-[21px] sm:p-3 md:p-3.5 lg:p-4">
        {/* Product image */}
        <div className="relative aspect-[.86] shrink-0 overflow-hidden rounded-[13px] bg-[#dedbd2] sm:rounded-[15px]">
          <img
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.055]"
            src={product.image}
            alt={product.name}
            loading="lazy"
          />

          {/* Image overlay */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0f2f22]/70 to-transparent" />

          {/* Product tag */}
          {product.tag && (
            <span className="absolute left-2.5 top-2.5 max-w-[65%] truncate rounded-full bg-[#fffefa]/95 px-2.5 py-1.5 text-[8px] font-extrabold uppercase tracking-[.8px] shadow-sm sm:left-3 sm:top-3 sm:text-[9px]">
              {product.tag}
            </span>
          )}

          {/* Wishlist button */}
          <button
            key={wishlistAnimation}
            type="button"
            className={`absolute right-2.5 top-2.5 grid h-9 w-9 place-items-center rounded-full border border-white/70 bg-[#fffefa]/95 shadow-md transition-all duration-300 hover:scale-110 sm:right-3 sm:top-3 sm:h-10 sm:w-10 ${
              liked ? "text-[#e86f3d]" : "text-[#1d4b36]"
            }`}
            aria-label={
              liked
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
            aria-pressed={liked}
            onClick={handleWishlistToggle}
          >
            <Heart
              key={`${wishlistAnimation}-${heartMotion}`}
              size={17}
              fill={liked ? "currentColor" : "none"}
              className={
                heartMotion === "add"
                  ? "animate-heart-add"
                  : "animate-heart-remove"
              }
            />
          </button>

          {/* Add to bag button */}
          <button
            type="button"
            className={`absolute bottom-2.5 left-2.5 right-2.5 flex min-h-[40px] items-center justify-center gap-2 overflow-hidden rounded-xl border border-white/30 text-[10px] font-extrabold tracking-[.7px] text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 sm:bottom-3 sm:left-3 sm:right-3 sm:min-h-[44px] sm:text-[11px] md:translate-y-[58px] md:group-hover:translate-y-0 ${
              bagAdded
                ? "bg-[#d7ef63] text-[#17211b]"
                : "bg-gradient-to-r from-[#0f2f22] via-[#1d4b36] to-[#2f6b52]"
            }`}
            aria-live="polite"
            onClick={addToBag}
          >
            <span
              key={bagAnimation}
              className={`flex items-center gap-2 ${
                bagAdded ? "animate-bag-added" : ""
              }`}
            >
              {bagAdded ? <Check size={15} /> : <Plus size={15} />}

              {bagAdded ? "ADDED TO BAG" : "ADD TO BAG"}
            </span>
          </button>
        </div>

        {/* Brand and discount */}
        <div className="mt-3 flex min-h-[22px] items-center justify-between gap-2 sm:mt-3.5">
          <span className="min-w-0 truncate text-[8px] font-extrabold tracking-[1.1px] text-[#66736b] sm:text-[9px] sm:tracking-[1.3px]">
            {product.brand}
          </span>

          {off > 0 && (
            <span className="shrink-0 rounded-full bg-[#e86f3d] px-2 py-1 text-[9px] font-extrabold text-white sm:px-2.5 sm:text-[10px]">
              {off}% OFF
            </span>
          )}
        </div>

        {/* Product name */}
        <h3 className="mt-1 line-clamp-2 text-[14px] font-bold leading-[1.3] text-[#17211b] sm:mt-1.5 sm:min-h-[44px] sm:text-[16px] md:text-[17px]">
          {product.name}
        </h3>

        {/* Premium Variant Selector */}
        {product.variants?.length > 0 && (
          <div className="mt-3 border-t border-[#dfe6d8]">
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor={`variant-${product.id}`}
                className="text-[9px] font-extrabold uppercase tracking-[1.2px] text-[#66736b] sm:text-[10px]"
              >
                {product.variantLabel || "Choose variant"}
              </label>

              <span className="rounded-full bg-[#e8efdf] px-2 py-1 text-[8px] font-bold uppercase tracking-wide text-[#2f6b52]">
                Available
              </span>
            </div>

            <div className="group relative">
              <select
                id={`variant-${product.id}`}
                value={variant}
                onChange={(e) => setVariant(e.target.value)}
                className="
          h-[44px] w-full cursor-pointer appearance-none
          rounded-xl border-2 border-[#dce5d5]
          bg-[#fffefa]
          pl-3.5 pr-12
          text-[11px] font-bold tracking-wide text-[#1d4b36]
          shadow-[inset_0_1px_2px_rgba(29,75,54,.04)]
          outline-none transition-all duration-200
          hover:border-[#8da17e]
          focus:border-[#2f6b52]
          focus:bg-white
          focus:ring-[3px] focus:ring-[#2f6b52]/10
          sm:h-[47px] sm:text-xs
        "
              >
                {product.variants.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="bg-[#fffefa] font-semibold text-[#1d4b36]"
                  >
                    {option}
                  </option>
                ))}
              </select>

              {/* Arrow container */}
              <div
                className="
        pointer-events-none absolute right-1.5 top-1/2
        flex h-[32px] w-[34px] -translate-y-1/2
        items-center justify-center
        rounded-lg bg-[#1d4b36]
        text-[#d7ef63]
        transition-colors duration-200
        group-hover:bg-[#2f6b52]
      "
              >
                <ChevronDown
                  size={16}
                  strokeWidth={2.5}
                  className="transition-transform duration-200 group-focus-within:rotate-180"
                />
              </div>
            </div>
          </div>
        )}

        {/* Pricing */}
        <div className="mt-auto flex min-w-0 flex-wrap items-end justify-between gap-x-2 gap-y-2 pt-3 sm:pt-3.5">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 sm:gap-x-2">
            <strong className="text-[18px] font-black text-[#1d4b36] sm:text-xl">
              {money(product.price)}
            </strong>

            {product.mrp > product.price && (
              <del className="text-[10px] text-[#9ca29d] sm:text-[11px]">
                {money(product.mrp)}
              </del>
            )}
          </div>

          {saving > 0 && (
            <span className="shrink-0 rounded-lg bg-[#d7ef63]/55 px-2 py-1 text-[9px] font-bold text-[#1d4b36] sm:text-[10px]">
              Save {money(saving)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
