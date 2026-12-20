/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import { coupons as couponList } from "../data/products";
const ShopContext = createContext(null);
const readBag = () => {
  try {
    return JSON.parse(localStorage.getItem("quickeee-bag")) || [];
  } catch {
    return [];
  }
};
const readWishlist = () => {
  try {
    return JSON.parse(localStorage.getItem("quickeee-wishlist")) || [];
  } catch {
    return [];
  }
};
export function ShopProvider({ children }) {
  const [bag, setBag] = useState(readBag);
  const [wishlist, setWishlist] = useState(readWishlist);
  const [coupon, setCoupon] = useState(null);
  const [toast, setToast] = useState("");
  useEffect(
    () => localStorage.setItem("quickeee-bag", JSON.stringify(bag)),
    [bag],
  );
  useEffect(
    () =>
      localStorage.setItem("quickeee-wishlist", JSON.stringify(wishlist)),
    [wishlist],
  );
  const notify = (message) => {
    setToast(message);
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => setToast(""), 2400);
  };
  const addItem = (product, variant) => {
    setBag((old) => {
      const match = old.find(
        (x) => x.id === product.id && x.variant === variant,
      );
      return match
        ? old.map((x) =>
            x.id === product.id && x.variant === variant
              ? { ...x, qty: x.qty + 1 }
              : x,
          )
        : [...old, { ...product, variant, qty: 1 }];
    });
    notify("Added to your bag");
  };
  const changeQty = (id, variant, qty) =>
    setBag((old) =>
      qty < 1
        ? old.filter((x) => !(x.id === id && x.variant === variant))
        : old.map((x) =>
            x.id === id && x.variant === variant ? { ...x, qty } : x,
          ),
    );
  const changeVariant = (id, oldVariant, newVariant) =>
    setBag((old) => {
      const target = old.find(
        (x) => x.id === id && x.variant === newVariant,
      );
      const source = old.find(
        (x) => x.id === id && x.variant === oldVariant,
      );
      if (!source || oldVariant === newVariant) return old;
      if (target)
        return old
          .filter((x) => !(x.id === id && x.variant === oldVariant))
          .map((x) =>
            x.id === id && x.variant === newVariant
              ? { ...x, qty: x.qty + source.qty }
              : x,
          );
      return old.map((x) =>
        x.id === id && x.variant === oldVariant
          ? { ...x, variant: newVariant }
          : x,
      );
    });
  const subtotal = bag.reduce((sum, x) => sum + x.price * x.qty, 0);
  const mrp = bag.reduce((sum, x) => sum + x.mrp * x.qty, 0);
  const productSavings = mrp - subtotal;
  const delivery = subtotal === 0 || subtotal >= 999 ? 0 : 49;
  const activeCoupon = coupon && subtotal >= coupon.min ? coupon : null;
  const couponDiscount = activeCoupon
    ? Math.min(
        activeCoupon.kind === "flat"
          ? activeCoupon.value
          : (subtotal * activeCoupon.value) / 100,
        activeCoupon.cap ?? Infinity,
        subtotal,
      )
    : 0;
  const total = Math.max(0, subtotal + delivery - couponDiscount);
  const itemCount = bag.reduce((sum, x) => sum + x.qty, 0);
  const toggleWishlist = (product) => {
    const exists = wishlist.some((item) => item.id === product.id);
    setWishlist((old) =>
      exists
        ? old.filter((item) => item.id !== product.id)
        : [...old, product],
    );
    notify(exists ? "Removed from your wishlist" : "Added to your wishlist");
  };
  const applyCoupon = (code) => {
    const found = couponList.find(
      (c) => c.code.toLowerCase() === code.trim().toLowerCase(),
    );
    if (!found) {
      notify("That code doesn’t look right. Try again.");
      return false;
    }
    if (subtotal < found.min) {
      notify(
        `Add ₹${(found.min - subtotal).toLocaleString("en-IN")} more to unlock`,
      );
      return false;
    }
    setCoupon(found);
    notify(`${found.code} applied — nice choice`);
    return true;
  };
  const value = {
    bag,
    setBag,
    coupon: activeCoupon,
    setCoupon,
    subtotal,
    mrp,
    productSavings,
    delivery,
    couponDiscount,
    total,
    itemCount,
    wishlist,
    wishlistCount: wishlist.length,
    isWishlisted: (id) => wishlist.some((item) => item.id === id),
    toggleWishlist,
    addItem,
    changeQty,
    changeVariant,
    applyCoupon,
    notify,
    clear: () => {
      setBag([]);
      setCoupon(null);
    },
  };
  return (
    <ShopContext.Provider value={value}>
      {children}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#17211b] px-[18px] py-3.5 text-xs font-bold text-white shadow-[0_18px_50px_rgba(31,45,36,.09)]">
          <span className="text-[#d7ef63]">✓</span>
          {toast}
        </div>
      )}
    </ShopContext.Provider>
  );
}
export const useShop = () => useContext(ShopContext);
