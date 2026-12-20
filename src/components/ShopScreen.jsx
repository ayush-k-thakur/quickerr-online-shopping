import { useEffect, useMemo, useState } from "react";
import { Check, ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { products } from "../data/products";
import ProductCard from "./ProductCard";
import { Eyebrow } from "./Primitives";

export default function ShopScreen({ onAdd }) {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [sortOpen, setSortOpen] = useState(false);
  const [filterVersion, setFilterVersion] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  const categories = ["All", "Home", "Carry", "Kitchen", "Stationery"];
  const sortOptions = [
    ["featured", "Featured"],
    ["low", "Price: low to high"],
    ["high", "Price: high to low"],
    ["discount", "Biggest discount"],
  ];
  const applyFilter = (update) => {
    update();
    setFilterVersion((version) => version + 1);
  };
  const filtered = useMemo(() => {
    let list = products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        `${p.name} ${p.brand}`.toLowerCase().includes(query.toLowerCase()),
    );
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "discount")
      list.sort(
        (a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp,
      );
    return list;
  }, [category, sort, query]);

  if (loading)
    return (
      <section
        className="mx-auto max-w-[1200px] px-4 py-20 md:px-6"
        aria-label="Loading products"
      >
        <div className="mb-9 h-11 w-[280px] animate-pulse bg-[#dedbd2]" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 md:gap-[18px]">
          {Array.from({ length: 8 }, (_, i) => (
            <div className="grid gap-2" key={i}>
              <div className="aspect-[.86] animate-pulse bg-[#dedbd2]" />
              <span className="h-3 w-3/4 animate-pulse bg-[#dedbd2]" />
              <span className="h-3 w-[45%] animate-pulse bg-[#dedbd2]" />
            </div>
          ))}
        </div>
      </section>
    );

  return (
    <div className="flex flex-col gap-6 mt-6 md:mt-0">
      <section className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-stretch px-4 md:min-h-[360px] md:grid-cols-[.85fr_1.15fr] md:px-6 md:py-8">
        <div className="z-[2] flex flex-col justify-center md:px-[36px] md:py-5 md:pr-[36px]">
          <h1 className="mb-3 text-[clamp(40px,13vw,50px)] font-bold leading-[.92] tracking-[-3px] md:text-[clamp(48px,6vw,68px)] md:tracking-[-4px]">
            Good things.
            <br />
            <em className="font-serif text-[#1d4b36] italic">Found here.</em>
          </h1>
          <p className="hidden sm:block max-w-[430px] leading-[0.9] text-[#66736b]">
            Useful, beautiful, and made to earn their place in your everyday.
          </p>
        </div>
        <div className="relative min-h-[240px] overflow-hidden rounded-[4px_50px_4px_4px] bg-[#c9c2b4] md:min-h-0 md:rounded-[4px_80px_4px_4px]">
          <img
            className="absolute inset-0 h-full w-full object-cover object-[center_55%] saturate-[.8]"
            src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1300&q=90"
            alt="Warm minimal interior"
          />
          <div className="absolute right-6 top-6 grid h-[92px] w-[92px] rotate-[8deg] place-items-center rounded-full bg-[#d7ef63] text-center text-xs font-extrabold leading-[1.2] md:h-[112px] md:w-[112px]">
            LESS, BUT
            <br />
            LOVELIER <span className="text-xl">✳</span>
          </div>
          <small className="absolute bottom-[18px] right-5 bg-[#fffefa]/90 px-4 py-3 text-[11px] leading-[1.4]">
            A considered collection
            <br />
            for the spaces in between.
          </small>
        </div>
      </section>

      <section
        id="catalogue"
        className="mx-auto max-w-[1200px] px-4 md:px-6 md:pb-[120px]"
      >
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row md:items-center">
          <div>
            <Eyebrow>CURATED FOR YOU</Eyebrow>
          </div>
          <div className="flex w-full items-stretch gap-2 md:w-auto">
            <label className="flex min-h-[43px] min-w-0 flex-1 items-center gap-2 border border-[#d9d6cc] bg-[#fffefa] px-3.5 md:w-[250px] md:flex-none">
              <Search size={16} />
              <input
                className="h-[43px] w-full border-0 bg-transparent outline-none"
                placeholder="Find your thing..."
                value={query}
                onChange={(e) =>
                  applyFilter(() => setQuery(e.target.value))
                }
              />
              {query && (
                <button
                  className="grid h-11 w-11 shrink-0 place-items-center border-0 bg-transparent text-[#66736b]"
                  onClick={() => applyFilter(() => setQuery(""))}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </label>
            <div
              className="relative shrink-0"
              onKeyDown={(e) => e.key === "Escape" && setSortOpen(false)}
            >
              <button
                type="button"
                className="group cursor-pointer relative flex h-[43px] min-w-[43px] items-center justify-center gap-2 border border-[#d9d6cc] bg-[#fffefa] px-3 text-[#1d4b36] transition-colors hover:border-[#1d4b36]"
                aria-label="Sort and filter products"
                aria-haspopup="menu"
                aria-expanded={sortOpen}
                onClick={() => setSortOpen((open) => !open)}
              >
                <SlidersHorizontal
                  size={18}
                  className={`transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 ${
                    sortOpen ? "animate-sort-icon" : ""
                  }`}
                />
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${
                    sortOpen ? "rotate-180" : ""
                  }`}
                />
                <span
                  role="tooltip"
                  className="pointer-events-none absolute right-0 top-[calc(100%+10px)] z-30 translate-y-1 whitespace-nowrap rounded bg-[#17211b] px-3 py-2 text-[10px] font-bold text-white opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                >
                  Sort & filter
                </span>
              </button>

              {sortOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+8px)] z-40 w-[230px] animate-filter-reveal border border-[#d9d6cc] bg-[#fffefa] p-2 shadow-[0_18px_50px_rgba(31,45,36,.14)]"
                >
                  <p className="px-3 py-2 text-[9px] font-extrabold tracking-[1.5px] text-[#66736b]">
                    SORT PRODUCTS
                  </p>
                  {sortOptions.map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      role="menuitem"
                      className={`flex cursor-pointer w-full items-center justify-between px-3 py-3 text-left text-xs font-bold transition-colors hover:bg-[#e9efd1] ${
                        sort === value
                          ? "bg-[#e9efd1] text-[#1d4b36]"
                          : "text-[#17211b]"
                      }`}
                      onClick={() => {
                        applyFilter(() => setSort(value));
                        setSortOpen(false);
                      }}
                    >
                      {label}
                      {sort === value && <Check size={15} />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="my-[15px] flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() =>
                applyFilter(() => setCategory(c))
              }
              className={`min-h-[34px] cursor-pointer rounded-full border border-[#d9d6cc] px-3 text-xs font-bold text-[#66736b] ${
                category === c ? "border-[#1d4b36] bg-[#1d4b36] text-white" : ""
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {filtered.length ? (
          <div
            key={filterVersion}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 md:gap-[18px]"
          >
            {filtered.map((p, i) => (
              <div
                key={p.id}
                style={{ animationDelay: `${i * 45}ms` }}
                className="h-full animate-filter-reveal"
              >
                <ProductCard product={p} onAdd={onAdd} />
              </div>
            ))}
          </div>
        ) : (
          <div className="min-h-[430px] border border-dashed border-[#d9d6cc] bg-[#fffefa]/50 px-10 py-10 text-center">
            <div className="flex min-h-[430px] flex-col items-center justify-center">
              <Search />
              <h3 className="my-4 text-xl font-bold">
                No little treasures found.
              </h3>
              <p className="text-[#66736b]">Try another search or category.</p>
              <button
                className="mt-5 border-0 border-b border-[#17211b] bg-transparent font-bold"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
              >
                Clear filters
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
