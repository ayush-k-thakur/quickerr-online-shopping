import { Check, Heart, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useShop } from "../context/ShopContext";
import { money } from "./Primitives";

export default function ProductCard({ product, onAdd }) {
  const { isWishlisted, toggleWishlist: toggleWishlistItem } = useShop();
  const [variant, setVariant] = useState(product.variants[0]);
  const liked = isWishlisted(product.id);
  const [heartMotion, setHeartMotion] = useState("remove");
  const [wishlistAnimation, setWishlistAnimation] = useState(0);
  const [bagAdded, setBagAdded] = useState(false);
  const [bagAnimation, setBagAnimation] = useState(0);
  const bagTimer = useRef(null);
  const off = Math.round((1 - product.price / product.mrp) * 100);
  const saving = product.mrp - product.price;

  useEffect(
    () => () => {
      if (bagTimer.current) window.clearTimeout(bagTimer.current);
    },
    [],
  );

  const handleWishlistToggle = () => {
    setHeartMotion(liked ? "remove" : "add");
    setWishlistAnimation((value) => value + 1);
    toggleWishlistItem(product);
  };

  const addToBag = () => {
    onAdd(product, variant);
    setBagAdded(true);
    setBagAnimation((value) => value + 1);
    if (bagTimer.current) window.clearTimeout(bagTimer.current);
    bagTimer.current = window.setTimeout(() => setBagAdded(false), 900);
  };

  return (
    <article className="group flex h-full min-w-0 flex-col rounded-[22px] bg-gradient-to-br from-[#d7ef63] via-[#2f6b52] to-[#0f2f22] p-px shadow-[0_12px_35px_rgba(29,75,54,.10)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(29,75,54,.18)]">
      <div className="flex h-full flex-col rounded-[21px] bg-gradient-to-b from-[#fffefa] to-[#f1f5e8] p-2">
        <div className="relative aspect-[.86] shrink-0 overflow-hidden rounded-[15px] bg-[#dedbd2]">
          <img
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.055]"
            src={product.image}
            alt={product.name}
          />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0f2f22]/70 to-transparent" />
          <span className="absolute left-3 top-3 rounded-full bg-[#fffefa]/95 px-3 py-1.5 text-[9px] font-extrabold tracking-[.8px] uppercase shadow-sm">
            {product.tag}
          </span>
          <button
            key={wishlistAnimation}
            className={`absolute right-3 top-3 grid h-[44px] w-[44px] place-items-center rounded-full border border-white/70 bg-[#fffefa]/95 shadow-md transition-all duration-300 hover:scale-110 ${
              liked
                ? "text-[#e86f3d] animate-heart-add"
                : "text-[#1d4b36] animate-heart-remove"
            }`}
            aria-label={
              liked ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`
            }
            aria-pressed={liked}
            onClick={handleWishlistToggle}
          >
            <Heart
              key={`${wishlistAnimation}-${heartMotion}`}
              size={18}
              fill={liked ? "currentColor" : "none"}
              className={
                heartMotion === "add"
                  ? "animate-heart-add cursor-pointer"
                  : "animate-heart-remove cursor-pointer"
              }
            />
          </button>
          <button
            className={`absolute cursor-pointer bottom-3 left-3 right-3 flex min-h-[44px] items-center justify-center gap-2 overflow-hidden rounded-xl border border-white/30 text-[11px] font-extrabold tracking-[.8px] text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:translate-y-0 md:translate-y-[58px] md:group-hover:translate-y-0 ${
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
              {bagAdded ? <Check size={16} /> : <Plus size={15} />}
              {bagAdded ? "ADDED TO BAG" : "ADD TO BAG"}
            </span>
          </button>
        </div>

        <div className="mt-2 flex min-h-[24px] items-center justify-between gap-3">
          <span className="text-[9px] font-extrabold tracking-[1.3px] text-[#66736b]">
            {product.brand}
          </span>
          <span className="rounded-full bg-[#e86f3d] px-2.5 py-1 text-[10px] font-extrabold text-white">
            {off}% OFF
          </span>
        </div>
        <h3 className="text-[17px] font-bold leading-[1.25] text-[#17211b] line-clamp-2 md:text-[18px]">
          {product.name}
        </h3>
        <label className="mt-2 flex items-center justify-between gap-2 text-[10px] font-bold text-[#66736b]">
          <span>{product.variantLabel}</span>
          <select
            className="min-w-0 max-w-[65%] border-0 border-b border-[#d9d6cc] bg-transparent py-1 text-right text-[11px] font-bold text-[#1d4b36] outline-none"
            value={variant}
            onChange={(event) => setVariant(event.target.value)}
            aria-label={`${product.name} ${product.variantLabel}`}
          >
            {product.variants.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <div className="mt-auto flex min-h-[38px] items-end justify-between gap-3 pt-1">
          <div className="flex min-w-[100px] items-baseline gap-2">
            <strong className="text-xl font-black text-[#1d4b36]">
              {money(product.price)}
            </strong>
            <del className="text-[#9ca29d]">{money(product.mrp)}</del>
          </div>
          <span className="rounded-lg bg-[#d7ef63]/55 px-2 py-1 text-[10px] font-bold text-[#1d4b36]">
            Save {money(saving)}
          </span>
        </div>
      </div>
    </article>
  );
}
