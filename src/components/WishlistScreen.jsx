import { ArrowLeft, ArrowRight, Heart } from "lucide-react";
import { useShop } from "../context/ShopContext";
import { Button, Eyebrow, PageHeading } from "./Primitives";
import ProductCard from "./ProductCard";

export default function WishlistScreen({ navigate }) {
  const { wishlist, addItem } = useShop();

  if (!wishlist.length) {
    return (
      <section className="mx-auto max-w-[760px] px-4 pb-[120px] pt-20 text-center">
        <Heart className="mx-auto mb-5 text-[#e86f3d]" size={40} />
        <Eyebrow>YOUR FAVOURITES</Eyebrow>
        <h1 className="my-4 text-[clamp(44px,13vw,48px)] font-bold leading-none tracking-[-3px] md:text-[72px]">
          A little list of
          <br />
          <em className="font-serif text-[#1d4b36] italic">lovely things.</em>
        </h1>
        <p className="mb-7 text-[#66736b]">
          Tap the heart on anything you love and it will wait for you here.
        </p>
        <Button onClick={() => navigate("shop")}>
          Explore the collection <ArrowRight size={16} />
        </Button>
      </section>
    );
  }

  return (
    <>
      <PageHeading
        kicker="YOUR FAVOURITES"
        title={
          <>
            Wishlist <small>({wishlist.length})</small>
          </>
        }
        action={
          <button
            className="flex items-center gap-2 border-0 bg-transparent text-xs font-bold"
            onClick={() => navigate("shop")}
          >
            <ArrowLeft size={16} /> Keep browsing{" "}
          </button>
        }
      />
      <section className="mx-auto grid max-w-[1200px] grid-cols-1 gap-3 px-4 pb-[120px] pt-5 sm:grid-cols-2 md:grid-cols-4 md:gap-[18px] md:px-6">
        {wishlist.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={addItem} />
        ))}
      </section>
    </>
  );
}
