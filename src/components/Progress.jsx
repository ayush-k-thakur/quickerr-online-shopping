const steps = [
  { title: "Product listing", detail: "Browse, sort, filter, add to bag" },
  { title: "Bag", detail: "Quantities, variants, price breakdown" },
  { title: "Coupons", detail: "Find and apply the best deal" },
  { title: "Checkout", detail: "Address and payment options" },
  { title: "Success", detail: "Order confirmed (mocked)" },
];

export default function Progress({ screen }) {
  const active = { shop: 1, bag: 2, coupons: 3, checkout: 4, success: 5 }[
    screen
  ];

  return (
    <div className="mx-auto flex max-w-[1200px] items-center gap-[30px] border-b border-[#d9d6cc] px-4 py-[18px] md:px-6">
      <span className="hidden text-[10px] font-bold tracking-[1.8px] text-[#66736b] md:block">YOUR LITTLE SHOPPING JOURNEY</span>
      <div className="flex min-w-0 flex-1 items-center overflow-x-auto">
        <div className="flex min-w-[470px] flex-1 items-center">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className={`flex flex-1 items-center text-[#a0a49f] ${
              active >= index + 1 ? "text-[#1d4b36]" : ""
            }`}
            aria-label={`${step.title}: ${step.detail}`}
            aria-current={active === index + 1 ? "step" : undefined}
          >
            <em
              className={`grid h-7 w-7 shrink-0 place-items-center text-[10px] font-bold ${
                active === index + 1 ? "rounded-full bg-[#1d4b36] text-white shadow-[0_0_0_4px_rgba(29,75,54,.12)]" : ""
              }`}
            >
              0{index + 1}
            </em>
            <span className="whitespace-nowrap text-[11px] font-bold" title={step.detail}>
              {step.title}
            </span>
            {index < steps.length - 1 && <i className="mx-3 h-px flex-1 bg-[#d9d6cc]" />}
          </div>
        ))}
        </div>
      </div>
    </div>
  );
}

