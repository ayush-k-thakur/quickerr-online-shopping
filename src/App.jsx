import { useCallback, useEffect, useState } from "react";
import BagScreen from "./components/BagScreen";
import CheckoutScreen from "./components/CheckoutScreen";
import Header from "./components/Header";
import ShopScreen from "./components/ShopScreen";
import SuccessScreen from "./components/SuccessScreen";
import WishlistScreen from "./components/WishlistScreen";
import { ShopProvider, useShop } from "./context/ShopContext";

const pathToScreen = {
  "/": "shop",
  "/shop": "shop",
  "/bag": "bag",
  "/checkout": "checkout",
  "/success": "success",
  "/wishlist": "wishlist",
};
const screenToPath = {
  shop: "/",
  bag: "/bag",
  checkout: "/checkout",
  success: "/success",
  wishlist: "/wishlist",
};
const readOrder = () => {
  try {
    const stored = JSON.parse(sessionStorage.getItem("quickeee-order"));
    return stored ? { ...stored, date: new Date(stored.date) } : null;
  } catch {
    return null;
  }
};

function StoreFlow() {
  const [order, setOrder] = useState(readOrder);
  const [screen, setScreen] = useState(
    () => {
      const route = pathToScreen[window.location.pathname] || "shop";
      return route === "success" && !order ? "shop" : route;
    },
  );
  const {
    addItem,
    bag,
    coupon,
    couponDiscount,
    delivery,
    mrp,
    productSavings,
    subtotal,
    total,
  } = useShop();

  const navigate = useCallback((nextScreen, replace = false) => {
    setScreen(nextScreen);
    window.history[replace ? "replaceState" : "pushState"](
      {},
      "",
      screenToPath[nextScreen],
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const onPopState = () =>
      setScreen(pathToScreen[window.location.pathname] || "shop");
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (!pathToScreen[window.location.pathname]) {
      window.history.replaceState({}, "", "/");
    } else if (screen === "success" && !order) {
      window.history.replaceState({}, "", "/");
    }
  }, [order, screen]);

  const handleSuccess = (payment) => {
    const nextOrder = {
      id: `QQ-${Date.now().toString().slice(-8)}`,
      amount: total,
      method: payment.method,
      date: new Date(),
      items: bag.map((item) => ({ ...item })),
      summary: {
        mrp,
        productSavings,
        subtotal,
        couponCode: coupon?.code,
        couponDiscount,
        delivery,
        total,
      },
    };
    setOrder(nextOrder);
    sessionStorage.setItem(
      "quickeee-order",
      JSON.stringify({ ...nextOrder, date: nextOrder.date.toISOString() }),
    );
    navigate("success");
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f4ec] text-[#17211b]">
      <Header navigate={navigate} />
      <main className="min-w-0 flex-1">
        {screen === "shop" && <ShopScreen onAdd={addItem} />}
        {screen === "bag" && <BagScreen navigate={navigate} />}
        {screen === "wishlist" && <WishlistScreen navigate={navigate} />}
        {screen === "checkout" && (
          <CheckoutScreen navigate={navigate} onSuccess={handleSuccess} />
        )}
        {screen === "success" && order && (
          <SuccessScreen order={order} navigate={navigate} />
        )}
      </main>
      <footer className="border-t border-[#d9d6cc] px-4 py-7 text-center text-[11px] tracking-[.5px] text-[#66736b] sm:px-6">
        Made with ❤️ by Ayush
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <StoreFlow />
    </ShopProvider>
  );
}
