import { Heart, ShoppingBag } from "lucide-react";
import { useShop } from "../context/ShopContext";
export default function Header({ navigate }) {
  const { itemCount, wishlistCount } = useShop();
  return (
    <header className="sticky top-0 z-20 grid h-[76px] grid-cols-[1fr_auto] items-center border-b border-[#d9d6cc] bg-[#f7f4ec]/95 px-4 backdrop-blur md:grid-cols-[1fr_auto_1fr] md:px-[5vw]">
      <button className="w-fit border-0 bg-transparent text-xl font-black tracking-[-1px] text-[#17211b] md:text-2xl  cursor-pointer" onClick={() => navigate("shop")}>
        quickerr<span className="align-top text-xs text-[#e86f3d]">®</span>
      </button>
      <div className="hidden text-[11px] font-bold tracking-[2px] text-[#66736b] md:block">
        OBJECTS WITH A LITTLE MORE SOUL{" "}
        <i className="ml-2 text-[#e86f3d]">✳</i>
      </div>
      <div className="flex justify-end gap-2">
        <button className="relative grid h-[44px] cursor-pointer w-[44px] place-items-center rounded-full border border-[#d9d6cc] bg-[#fffefa]" aria-label="Wishlist" onClick={() => navigate("wishlist")}>
          <Heart size={19} />
          {wishlistCount > 0 && <b className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#e86f3d] px-1 text-[10px] text-white">{wishlistCount}</b>}
        </button>
        <button className="flex min-h-[44px] items-center gap-2 cursor-pointer rounded-full border border-[#d9d6cc] bg-[#fffefa] px-3 text-sm font-bold sm:px-4" onClick={() => navigate("bag")}>
          <ShoppingBag size={17} /> Bag <b className="grid min-h-5 min-w-5 place-items-center rounded-full bg-[#1d4b36] text-xs text-white">{itemCount}</b>
        </button>
      </div>
    </header>
  );
}
