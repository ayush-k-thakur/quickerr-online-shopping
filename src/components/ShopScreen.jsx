
import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  SlidersHorizontal,
  X,
  Sparkles,
} from "lucide-react";

import { products } from "../data/products";
import ProductCard from "./ProductCard";
import { Eyebrow } from "./Primitives";

export default function ShopScreen({ onAdd }) {
  const pageSize = 20;
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [sortOpen, setSortOpen] = useState(false);
  const [filterVersion, setFilterVersion] = useState(0);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 500);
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
    setPage(1);
    setFilterVersion((v) => v + 1);
  };

  const filtered = useMemo(() => {
    let list = products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        `${p.name} ${p.brand}`.toLowerCase().includes(query.toLowerCase())
    );

    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "discount") {
      list.sort(
        (a, b) =>
          (b.mrp - b.price) / b.mrp -
          (a.mrp - a.price) / a.mrp
      );
    }

    return list;
  }, [category, sort, query]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const pageStart = (page - 1) * pageSize;
  const visibleProducts = filtered.slice(pageStart, pageStart + pageSize);

  const changePage = (nextPage) => {
    setPage(nextPage);
    setFilterVersion((v) => v + 1);
    document
      .getElementById("catalogue")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (loading) {
    return (
      <section className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
        <div className="mb-7 h-9 w-48 animate-pulse rounded-lg bg-[#e8e5d9] sm:w-64 sm:h-12" />

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="space-y-2">
              <div className="aspect-[.86] animate-pulse rounded-xl bg-gradient-to-br from-[#e9e7dd] to-[#dcded2] sm:rounded-2xl" />
              <div className="h-3 w-3/4 animate-pulse rounded bg-[#e8e5d9]" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-[#e8e5d9]" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <main className="relative isolate overflow-hidden bg-[#f7f5ed]">

      {/* BACKGROUND GRADIENTS */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-32 -top-24 h-[280px] w-[280px] rounded-full bg-[#dce9bd]/40 blur-[85px] sm:h-[420px] sm:w-[420px] sm:blur-[110px] lg:h-[550px] lg:w-[550px]" />

        <div className="absolute -left-32 top-[450px] h-[280px] w-[280px] rounded-full bg-[#eac5a8]/20 blur-[90px] sm:h-[400px] sm:w-[400px] lg:top-[520px]" />

        <div className="absolute right-0 top-[1100px] h-[300px] w-[300px] rounded-full bg-[#d8e4c9]/30 blur-[100px] sm:h-[450px] sm:w-[450px]" />
      </div>

      {/* HERO SECTION */}

      <section className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-6 px-4 pb-8 pt-7 sm:gap-8 sm:px-7 sm:pb-12 sm:pt-10 md:grid-cols-[0.9fr_1.1fr] md:gap-6 md:px-8 md:py-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10 lg:px-12 lg:py-14">

        {/* HERO TEXT */}

        <div className="relative z-10 flex flex-col items-start md:pl-1 lg:pl-5">

          <div className="mb-4 flex items-center gap-2 rounded-full border border-[#dce2d1] bg-white/65 px-3 py-1.5 backdrop-blur-md sm:mb-5 sm:px-3.5 sm:py-2">
            <Sparkles size={12} className="text-[#e7794c]" />

            <span className="text-[8px] font-extrabold tracking-[1.5px] text-[#55715c] sm:text-[9px] sm:tracking-[2px]">
              OBJECTS WITH A LITTLE MORE SOUL
            </span>
          </div>

          <h1 className="text-[clamp(43px,10vw,54px)] font-extrabold leading-[.94] tracking-[-2.8px] text-[#17231c] sm:text-[clamp(52px,7vw,65px)] sm:tracking-[-3.5px] md:text-[clamp(44px,5vw,58px)] lg:text-[clamp(60px,6vw,78px)] lg:tracking-[-4.5px]">
            Good things.
            <br />
            <span className="font-serif font-medium italic tracking-[-2px] text-[#20543e] sm:tracking-[-3px]">
              Found here.
            </span>
          </h1>

          <p className="mt-4 max-w-[340px] text-[12px] leading-[1.65] text-[#737a6e] sm:mt-5 sm:max-w-[390px] sm:text-sm sm:leading-7 md:mt-4 md:text-[12px] lg:mt-6 lg:text-base">
            Useful, beautiful, and made to earn their place in your everyday.
            Discover the little things that make a difference.
          </p>

          <button
            type="button"
            onClick={() =>
              document
                .getElementById("catalogue")
                ?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                })
            }
            className="group mt-5 flex items-center gap-3 rounded-full bg-gradient-to-r from-[#20543e] to-[#32684d] px-4 py-2.5 text-[10px] font-bold text-white shadow-[0_6px_20px_rgba(32,84,62,.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:mt-7 sm:gap-4 sm:px-5 sm:py-3 md:mt-5 lg:mt-8 lg:px-6 lg:py-3.5 lg:text-xs"
          >
            Explore collection

            <span className="grid h-6 w-6 place-items-center rounded-full bg-white/15 transition-transform group-hover:translate-x-1 sm:h-7 sm:w-7">
              <ArrowUpRight size={14} />
            </span>
          </button>

          <div className="mt-6 hidden items-center gap-3 sm:flex lg:mt-10">
            <div className="flex -space-x-2">
              <span className="h-6 w-6 rounded-full border-2 border-[#f7f5ed] bg-[#d6bda5] sm:h-7 sm:w-7" />
              <span className="h-6 w-6 rounded-full border-2 border-[#f7f5ed] bg-[#9aab87] sm:h-7 sm:w-7" />
              <span className="h-6 w-6 rounded-full border-2 border-[#f7f5ed] bg-[#e5a47f] sm:h-7 sm:w-7" />
            </div>

            <p className="text-[9px] font-medium tracking-wide text-[#777d70] sm:text-[10px]">
              Thoughtfully picked. Everyday loved.
            </p>
          </div>
        </div>

        {/* HERO IMAGE */}

        <div className="group relative h-[245px] overflow-hidden rounded-[18px_65px_18px_18px] bg-gradient-to-br from-[#e4e7dd] via-[#d9e1d8] to-[#b9cbb8] shadow-[0_15px_40px_rgba(46,64,47,.08)] sm:h-[330px] sm:rounded-[22px_80px_22px_22px] md:h-[300px] lg:h-[410px] lg:rounded-[24px_90px_24px_24px]">

          <img
            className="absolute inset-0 h-full w-full object-cover object-center saturate-[.85] transition-transform duration-[1200ms] group-hover:scale-[1.035]"
            src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1500&q=90"
            alt="Warm minimal interior"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#17231c]/20 via-transparent to-white/10" />

          {/* Floating badge */}

          <div className="absolute right-4 top-4 flex h-[76px] w-[76px] rotate-[8deg] flex-col items-center justify-center rounded-full bg-[#d9f16c] text-center text-[8px] font-black leading-[1.3] text-[#17231c] shadow-lg transition-transform duration-500 group-hover:rotate-0 sm:right-6 sm:top-6 sm:h-[100px] sm:w-[100px] sm:text-[10px] md:h-[85px] md:w-[85px] lg:right-9 lg:top-9 lg:h-[120px] lg:w-[120px] lg:text-xs">
            LESS, BUT
            <br />
            LOVELIER
            <span className="mt-1 text-lg sm:mt-2 sm:text-xl">✳</span>
          </div>

          {/* Floating caption */}

          <div className="absolute bottom-3 left-3 rounded-xl border border-white/50 bg-[#fffefa]/85 px-3 py-2.5 shadow-lg backdrop-blur-xl sm:bottom-5 sm:left-5 sm:px-4 sm:py-3 md:bottom-4 md:left-4 lg:bottom-8 lg:left-8 lg:px-5 lg:py-4">
            <span className="mb-1 block text-[7px] font-bold tracking-[1.5px] text-[#e7794c] sm:text-[9px] sm:tracking-[2px]">
              THE QUICKERR EDIT
            </span>

            <p className="text-[9px] font-semibold leading-relaxed text-[#26362a] sm:text-xs md:text-[10px] lg:text-sm">
              A considered collection
              <br />
              for the spaces in between.
            </p>
          </div>

          <div className="absolute bottom-5 right-5 hidden h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/20 text-white backdrop-blur-md sm:flex lg:bottom-7 lg:right-7 lg:h-14 lg:w-14">
            <ArrowUpRight size={20} />
          </div>
        </div>
      </section>

      {/* DIVIDER */}

      <div className="md:mt-5 mx-auto max-w-[1250px] px-4 sm:px-7 lg:px-12">
        <div className="h-px bg-gradient-to-r from-transparent via-[#c9d1bd] to-transparent" />
      </div>

      {/* PRODUCT CATALOGUE */}

      <section
        id="catalogue"
        className="relative mx-auto max-w-[1320px] scroll-mt-20 px-4 pb-14 pt-9 sm:px-7 sm:pb-20 sm:pt-12 md:px-8 md:pt-14 lg:px-12 lg:pb-24 lg:pt-16"
      >

        {/* SECTION HEADING */}

        <div className="mb-5 flex flex-col gap-4 sm:mb-7 md:flex-row md:items-end md:justify-between">

          <div>
            <div className="mb-2 flex items-center gap-2 sm:mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e7794c]" />
              <Eyebrow>CURATED FOR YOU</Eyebrow>
            </div>

            <h2 className="text-[27px] font-extrabold tracking-[-1.4px] text-[#17231c] sm:text-3xl md:text-[32px] lg:text-[42px] lg:tracking-[-1.8px]">
              Things worth keeping<span className="text-[#e7794c]">.</span>
            </h2>

            <p className="mt-1.5 text-[11px] text-[#818579] sm:mt-2 sm:text-xs md:text-[11px] lg:text-sm">
              Little discoveries for your everyday life.
            </p>
          </div>

          {/* SEARCH AND SORT */}

          <div className="flex w-full items-center gap-2 md:w-auto">

            <label className="group flex h-[42px] min-w-0 flex-1 items-center gap-2.5 rounded-full border border-[#deded2] bg-white/75 px-3.5 shadow-sm backdrop-blur-md transition-all duration-300 focus-within:border-[#71917b] focus-within:shadow-[0_0_0_3px_rgba(32,84,62,.06)] sm:h-[46px] sm:px-4 md:w-[220px] md:flex-none lg:h-[49px] lg:w-[285px] lg:px-5">
              <Search
                size={15}
                className="shrink-0 text-[#718073] sm:h-4 sm:w-4"
              />

              <input
                className="h-full w-full min-w-0 bg-transparent text-[11px] text-[#17231c] outline-none placeholder:text-[#a1a397] sm:text-xs lg:text-sm"
                placeholder="Find your thing..."
                value={query}
                onChange={(e) =>
                  applyFilter(() => setQuery(e.target.value))
                }
              />

              {query && (
                <button
                  type="button"
                  className="text-[#788275] hover:text-[#e7794c]"
                  onClick={() => applyFilter(() => setQuery(""))}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </label>

            {/* SORT */}

            <div
              className="relative shrink-0"
              onKeyDown={(e) =>
                e.key === "Escape" && setSortOpen(false)
              }
            >
              <button
                type="button"
                className={`flex h-[42px] items-center gap-2 rounded-full border px-3 text-[#20543e] shadow-sm transition-all sm:h-[46px] sm:px-4 lg:h-[49px] ${
                  sortOpen
                    ? "border-[#20543e] bg-[#e7eddf]"
                    : "border-[#deded2] bg-white/75 hover:border-[#8da18c]"
                }`}
                aria-label="Sort products"
                aria-haspopup="menu"
                aria-expanded={sortOpen}
                onClick={() => setSortOpen((open) => !open)}
              >
                <SlidersHorizontal size={16} />

                <span className="hidden text-xs font-bold sm:block">
                  Sort
                </span>

                <ChevronDown
                  size={13}
                  className={`transition-transform duration-300 ${
                    sortOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {sortOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+8px)] z-40 w-[210px] animate-filter-reveal overflow-hidden rounded-xl border border-[#e5e4d9] bg-[#fffefa] p-2 shadow-[0_20px_50px_rgba(31,45,36,.15)] sm:w-[230px] sm:rounded-2xl"
                >
                  <p className="px-3 py-2 text-[8px] font-extrabold tracking-[1.5px] text-[#8b9183] sm:text-[9px]">
                    SORT YOUR DISCOVERIES
                  </p>

                  {sortOptions.map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      role="menuitem"
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-[10px] font-semibold transition-all sm:py-3 sm:text-xs ${
                        sort === value
                          ? "bg-[#eaf0e4] text-[#20543e]"
                          : "text-[#66736b] hover:bg-[#f5f3eb]"
                      }`}
                      onClick={() => {
                        applyFilter(() => setSort(value));
                        setSortOpen(false);
                      }}
                    >
                      {label}
                      {sort === value && <Check size={14} />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* CATEGORY TABS */}

        <div className="mb-6 -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 scrollbar-none sm:mx-0 sm:mb-7 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => applyFilter(() => setCategory(c))}
              className={`shrink-0 rounded-full border px-3 py-2 text-[10px] font-bold transition-all duration-300 sm:px-5 sm:py-2.5 sm:text-[11px] ${
                category === c
                  ? "border-[#20543e] bg-gradient-to-r from-[#20543e] to-[#32684d] text-white shadow-[0_5px_15px_rgba(32,84,62,.17)]"
                  : "border-[#dcded1] bg-white/60 text-[#69756b] hover:border-[#a1b29b] hover:bg-[#e9eee2] hover:text-[#20543e]"
              }`}
            >
              {c}

              {category === c && (
                <span className="ml-1.5 inline-block h-1 w-1 rounded-full bg-[#d9f16c] align-middle sm:ml-2" />
              )}
            </button>
          ))}
        </div>

        {/* RESULTS INFO */}

        <div className="mb-4 flex items-center justify-between border-b border-[#e2e1d7] pb-3 sm:mb-5 sm:pb-4">
          <p className="text-[10px] text-[#818579] sm:text-xs">
            Showing{" "}
            <span className="font-bold text-[#26362a]">
              {filtered.length ? pageStart + 1 : 0}-{Math.min(
                pageStart + pageSize,
                filtered.length,
              )}
            </span>{" "}
            of{" "}
            <span className="font-bold text-[#26362a]">
              {filtered.length}
            </span>{" "}
            {filtered.length === 1 ? "discovery" : "discoveries"}
          </p>

          <span className="text-[8px] font-bold tracking-[1px] text-[#9a9c8f] sm:text-[9px] sm:tracking-[1.5px]">
            {category.toUpperCase()} COLLECTION
          </span>
        </div>

        {/* PRODUCTS */}

        {filtered.length ? (
          <div
            key={`${filterVersion}-${page}`}
            className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-7 md:grid-cols-2 md:gap-x-5 md:gap-y-8 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-10"
          >
            {visibleProducts.map((p, i) => (
              <div
                key={p.id}
                style={{ animationDelay: `${i * 45}ms` }}
                className="group relative h-full animate-filter-reveal rounded-[15px] bg-gradient-to-br from-white/80 via-[#f5f5ec]/60 to-[#e6ecdd]/70 p-[1px] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(42,66,46,.10)] sm:rounded-[19px] lg:rounded-[21px]"
              >
                <div className="h-full overflow-hidden rounded-[14px] bg-white/70 sm:rounded-[18px] lg:rounded-[20px]">
                  <ProductCard product={p} onAdd={onAdd} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="relative flex min-h-[260px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#e1e4d7] bg-gradient-to-br from-[#fffefa] via-[#f2f3e9] to-[#e8eddf] px-5 text-center sm:min-h-[340px] sm:rounded-3xl sm:px-8">

            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#d9f16c]/20 blur-3xl" />

            <div className="relative mb-4 grid h-12 w-12 place-items-center rounded-full bg-white shadow-md sm:h-16 sm:w-16">
              <Search size={21} className="text-[#55715c] sm:h-6 sm:w-6" />
            </div>

            <h3 className="relative text-lg font-bold tracking-tight text-[#17231c] sm:text-2xl">
              No little treasures found.
            </h3>

            <p className="relative mt-2 text-[11px] text-[#818579] sm:mt-3 sm:text-sm">
              Try another search or explore a different category.
            </p>

            <button
              type="button"
              className="relative mt-5 rounded-full bg-[#20543e] px-5 py-2.5 text-[10px] font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#172e22] sm:mt-7 sm:px-6 sm:py-3 sm:text-xs"
              onClick={() => {
                setQuery("");
                setCategory("All");
                setPage(1);
              }}
            >
              Explore everything
            </button>
          </div>
        )}

        {totalPages > 1 && (
          <nav
            aria-label="Product pages"
            className="mt-8 flex items-center justify-center gap-2 sm:mt-10"
          >
            <button
              type="button"
              aria-label="Previous product page"
              disabled={page === 1}
              onClick={() => changePage(page - 1)}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[#dcded1] bg-white/70 text-[#20543e] transition hover:border-[#20543e] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            {Array.from({ length: totalPages }, (_, index) => {
              const pageNumber = index + 1;
              return (
                <button
                  key={pageNumber}
                  type="button"
                  aria-label={`Go to product page ${pageNumber}`}
                  aria-current={page === pageNumber ? "page" : undefined}
                  onClick={() => changePage(pageNumber)}
                  className={`h-10 min-w-10 cursor-pointer rounded-full border px-3 text-xs font-bold transition ${
                    page === pageNumber
                      ? "border-[#20543e] bg-[#20543e] text-white"
                      : "border-[#dcded1] bg-white/70 text-[#66736b] hover:border-[#20543e]"
                  }`}
                >
                  {pageNumber}
                </button>
              );
            })}

            <button
              type="button"
              aria-label="Next product page"
              disabled={page === totalPages}
              onClick={() => changePage(page + 1)}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[#dcded1] bg-white/70 text-[#20543e] transition hover:border-[#20543e] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </nav>
        )}

        {/* BRAND MESSAGE */}

        <div className="relative mt-12 overflow-hidden rounded-[20px] border border-[#dfe5d7] bg-gradient-to-br from-[#eaf0e1] via-[#f4f2e8] to-[#f5e9df] px-5 py-9 text-center sm:mt-16 sm:rounded-[25px] sm:px-10 sm:py-12 md:mt-20 md:py-14 lg:rounded-[28px] lg:px-12 lg:py-16">

          <div className="absolute -left-16 -top-20 h-40 w-40 rounded-full bg-[#d9f16c]/25 blur-[60px] sm:h-52 sm:w-52 sm:blur-[70px]" />

          <div className="absolute -bottom-20 -right-10 h-44 w-44 rounded-full bg-[#e7794c]/15 blur-[60px] sm:h-56 sm:w-56 sm:blur-[70px]" />

          <span className="relative mb-3 inline-flex items-center gap-2 text-[8px] font-extrabold tracking-[2px] text-[#e7794c] sm:mb-4 sm:text-[9px] sm:tracking-[2.5px]">
            <Sparkles size={12} />
            THE QUICKERR PHILOSOPHY
          </span>

          <h2 className="relative mx-auto max-w-[650px] text-[27px] font-extrabold leading-tight tracking-[-1px] text-[#17231c] sm:text-3xl sm:tracking-[-1.5px] md:text-4xl lg:text-5xl">
            Less clutter.
            <span className="font-serif font-medium italic text-[#20543e]">
              {" "}More meaning.
            </span>
          </h2>

          <p className="relative mx-auto mt-3 max-w-[430px] text-[11px] leading-6 text-[#747b6e] sm:mt-5 sm:text-sm sm:leading-7">
            We believe the smallest details can make everyday life a little more beautiful.
          </p>

          <div className="relative mx-auto mt-5 h-px w-12 bg-gradient-to-r from-transparent via-[#e7794c] to-transparent sm:mt-7 sm:w-16" />

          <span className="relative mt-4 inline-block text-[8px] font-bold tracking-[2px] text-[#718073] sm:mt-5 sm:text-[9px] sm:tracking-[3px]">
            GOOD THINGS. FOUND HERE.
          </span>
        </div>

      </section>
    </main>
  );
}
