import { Heart, ShoppingBag, Sparkles } from "lucide-react";
import { useShop } from "../context/ShopContext";

export default function Header({ navigate }) {
  const { itemCount, wishlistCount } = useShop();

  return (
    <header className="sticky top-0 z-50 border-b border-[#deded2]/80 bg-gradient-to-r from-[#faf8f1]/95 via-[#f7f5ed]/95 to-[#eef1e5]/95 shadow-[0_3px_18px_rgba(34,49,37,.035)] backdrop-blur-xl">
      <div className="mx-auto grid h-[60px] max-w-[1500px] grid-cols-[1fr_auto] items-center px-4 sm:h-[66px] sm:px-7 md:h-[70px] md:grid-cols-[1fr_auto_1fr] md:px-8 lg:h-[76px] lg:px-[5vw]">
        {/* LOGO */}

        <button
          type="button"
          onClick={() => navigate("shop")}
          aria-label="Go to homepage"
          className="group flex w-fit cursor-pointer items-center border-0 bg-transparent text-[21px] font-black tracking-[-1.3px] text-[#17211b] transition-all duration-300 hover:text-[#20543e] sm:text-[23px] md:text-[24px] lg:text-[26px]"
        >
          quickerr
          <span className="ml-0.5 -mt-3 text-[9px] font-bold text-[#e86f3d] transition-transform duration-300 group-hover:-translate-y-1 sm:text-[10px]">
            ®
          </span>
        </button>

        {/* CENTER TAGLINE */}

        <div className="hidden items-center justify-center gap-2 md:flex">
          <Sparkles
            size={13}
            className="text-[#e86f3d] transition-transform duration-500 hover:rotate-45"
          />

          <span className="text-[9px] font-extrabold tracking-[1.5px] text-[#66736b] lg:text-[10px] lg:tracking-[2px]">
            Find Your Favourites, All In One Place
          </span>

          <Sparkles
            size={13}
            className="text-[#e86f3d] transition-transform duration-500 hover:rotate-45"
          />
        </div>

        {/* ACTIONS */}

        <div className="flex items-center justify-end gap-2 sm:gap-2.5">
          {/* WISHLIST */}

          <button
            type="button"
            aria-label={`Wishlist${wishlistCount > 0 ? `, ${wishlistCount} items` : ""}`}
            onClick={() => navigate("wishlist")}
            className="group relative grid h-[38px] w-[38px] cursor-pointer place-items-center rounded-full border border-[#deded2] bg-gradient-to-br from-white to-[#f7f5ed] text-[#26362a] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d6b9a7] hover:bg-white hover:shadow-md sm:h-[42px] sm:w-[42px] md:h-[44px] md:w-[44px]"
          >
            <Heart
              size={17}
              strokeWidth={1.9}
              className={`transition-all duration-300 group-hover:scale-110 ${
                wishlistCount > 0
                  ? "fill-[#e86f3d] text-[#e86f3d]"
                  : "group-hover:text-[#e86f3d]"
              }`}
            />

            {wishlistCount > 0 && (
              <b className="absolute -right-1 -top-1 grid h-[17px] min-w-[17px] place-items-center rounded-full border-2 border-[#f7f5ed] bg-[#e86f3d] px-1 text-[8px] font-bold text-white shadow-sm sm:h-5 sm:min-w-5 sm:text-[9px]">
                {wishlistCount > 99 ? "99+" : wishlistCount}
              </b>
            )}
          </button>

          {/* BAG */}

          <button
            type="button"
            onClick={() => navigate("bag")}
            aria-label={`Shopping bag, ${itemCount} items`}
            className="group flex h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#deded2] bg-gradient-to-br from-white to-[#f7f5ed] px-3 text-[11px] font-bold text-[#17211b] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#aebda9] hover:shadow-md sm:h-[42px] sm:gap-2 sm:px-3.5 sm:text-xs md:h-[44px] md:px-4 md:text-sm"
          >
            <ShoppingBag
              size={15}
              strokeWidth={1.9}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-[17px] sm:w-[17px]"
            />

            <span>Bag</span>

            <b className="grid h-[18px] min-w-[18px] place-items-center rounded-full bg-gradient-to-br from-[#20543e] to-[#32684d] px-1 text-[9px] font-bold text-white shadow-sm sm:h-5 sm:min-w-5 sm:text-[10px]">
              {itemCount > 99 ? "99+" : itemCount}
            </b>
          </button>
        </div>
      </div>
    </header>
  );
}
