import { useState } from "react";
import {
  ArrowLeft,
  Banknote,
  Building2,
  Check,
  CreditCard,
  LockKeyhole,
  ShieldCheck,
  Smartphone,
  Truck,
} from "lucide-react";
import { useShop } from "../context/ShopContext";
import { Button, PageHeading, PriceSummary, money } from "./Primitives";
const banks = [
  "HDFC Bank",
  "ICICI Bank",
  "SBI",
  "Axis Bank",
  "Kotak Mahindra",
  "Yes Bank",
  "Bank of Baroda",
  "IDFC First Bank",
  "IndusInd Bank",
  "Federal Bank",
];
export default function CheckoutScreen({ navigate, onSuccess }) {
  const { bag, total } = useShop();
  const [deliveryDetails, setDeliveryDetails] = useState({
      name: "",
      address: "",
      city: "",
      postcode: "",
      phone: "",
    }),
    [method, setMethod] = useState(""),
    [upi, setUpi] = useState(""),
    [bank, setBank] = useState(""),
    [busy, setBusy] = useState(false);
  const [card, setCard] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  });
  const validCard =
    card.number.replace(/\s/g, "").length === 16 &&
    /^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry) &&
    card.cvv.length >= 3 &&
    card.name.trim().length > 1;
  const validDelivery =
    deliveryDetails.name.trim().length > 1 &&
    deliveryDetails.address.trim().length > 5 &&
    deliveryDetails.city.trim().length > 1 &&
    /^\d{6}$/.test(deliveryDetails.postcode) &&
    /^\d{10}$/.test(deliveryDetails.phone);
  const valid =
    validDelivery &&
    (method === "upi"
      ? /^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(upi)
      : method === "card"
        ? validCard
        : method === "bank"
          ? !!bank
          : method === "cod"
            ? total < 5000
            : false);
  const updateDelivery = (field, value) =>
    setDeliveryDetails((details) => ({ ...details, [field]: value }));
  const pay = () => {
    if (!valid || busy) return;
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      if (method === "upi" && upi.toLowerCase() === "fail@upi") {
        window.alert("Payment failed. Please check your UPI ID and retry.");
        return;
      }
      onSuccess({
        method:
          method === "upi"
            ? `UPI · ${upi}`
            : method === "card"
              ? `Card ending ${card.number.slice(-4)}`
              : method === "bank"
                ? `Net banking · ${bank}`
                : "Cash on delivery",
      });
    }, 1300);
  };
  return (
    <>
      <PageHeading
        kicker="ALMOST AT YOUR DOOR"
        title="Checkout."
        sub="Take a breath. Your details are safe in this mock checkout."
        action={
          <button className="flex items-center gap-2 border-0 bg-transparent text-xs font-bold text-[#17211b]" onClick={() => navigate("bag")}>
            <ArrowLeft size={16} /> Back to bag
          </button>
        }
      />
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-4 pb-[120px] pt-5 md:grid-cols-[1fr_365px] md:px-6">
        <div>
          <section className="mb-8 border border-[#d9d6cc] bg-[#fffefa] p-[18px] md:p-7">
            <div className="mb-6 flex gap-4">
              <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-[#d7ef63] text-[11px] font-extrabold">01</span>
              <div>
                <h2 className="text-[22px]">Where should we send it?</h2>
                <p className="mt-1 text-xs text-[#66736b]">Your things deserve a good landing.</p>
              </div>
            </div>
            <form
              className="grid grid-cols-1 gap-4 md:grid-cols-2"
              autoComplete="off"
              onSubmit={(event) => event.preventDefault()}
            >
              <label className="text-[10px] font-extrabold tracking-[1px] text-[#66736b]">
                RECIPIENT NAME
                <input
                  className="mt-2 h-[43px] w-full border border-[#d9d6cc] bg-[#fffefa] px-3 text-[13px] font-normal normal-case tracking-normal text-[#17211b]"
                  name="checkout-recipient-name"
                  autoComplete="off"
                  value={deliveryDetails.name}
                  onChange={(event) =>
                    updateDelivery("name", event.target.value)
                  }
                  placeholder="Full name"
                />
              </label>
              <label className="text-[10px] font-extrabold tracking-[1px] text-[#66736b]">
                PHONE NUMBER
                <input
                  className="mt-2 h-[43px] w-full border border-[#d9d6cc] bg-[#fffefa] px-3 text-[13px] font-normal normal-case tracking-normal text-[#17211b]"
                  name="checkout-phone"
                  autoComplete="off"
                  type="tel"
                  inputMode="numeric"
                  maxLength="10"
                  value={deliveryDetails.phone}
                  onChange={(event) =>
                    updateDelivery(
                      "phone",
                      event.target.value.replace(/\D/g, "").slice(0, 10),
                    )
                  }
                  placeholder="10-digit mobile number"
                />
              </label>
              <label className="text-[10px] font-extrabold tracking-[1px] text-[#66736b] md:col-span-2">
                STREET ADDRESS
                <input
                  className="mt-2 h-[43px] w-full border border-[#d9d6cc] bg-[#fffefa] px-3 text-[13px] font-normal normal-case tracking-normal text-[#17211b]"
                  name="checkout-street-address"
                  autoComplete="off"
                  value={deliveryDetails.address}
                  onChange={(event) =>
                    updateDelivery("address", event.target.value)
                  }
                  placeholder="House, street and area"
                />
              </label>
              <label className="text-[10px] font-extrabold tracking-[1px] text-[#66736b]">
                CITY
                <input
                  className="mt-2 h-[43px] w-full border border-[#d9d6cc] bg-[#fffefa] px-3 text-[13px] font-normal normal-case tracking-normal text-[#17211b]"
                  name="checkout-city"
                  autoComplete="off"
                  value={deliveryDetails.city}
                  onChange={(event) =>
                    updateDelivery("city", event.target.value)
                  }
                  placeholder="City"
                />
              </label>
              <label className="text-[10px] font-extrabold tracking-[1px] text-[#66736b]">
                POSTCODE
                <input
                  className="mt-2 h-[43px] w-full border border-[#d9d6cc] bg-[#fffefa] px-3 text-[13px] font-normal normal-case tracking-normal text-[#17211b]"
                  name="checkout-postcode"
                  autoComplete="off"
                  inputMode="numeric"
                  maxLength="6"
                  value={deliveryDetails.postcode}
                  onChange={(event) =>
                    updateDelivery(
                      "postcode",
                      event.target.value.replace(/\D/g, "").slice(0, 6),
                    )
                  }
                  placeholder="6-digit postcode"
                />
              </label>
            </form>
          </section>
          <section className="mb-8 border border-[#d9d6cc] bg-[#fffefa] p-[18px] md:p-7">
            <div className="mb-6 flex gap-4">
              <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-[#d7ef63] text-[11px] font-extrabold">02</span>
              <div>
                <h2 className="text-[22px]">How would you like to pay?</h2>
                <p className="mt-1 text-xs text-[#66736b]">
                  All payment methods are simulated. No real details are sent.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                ["upi", "UPI", Smartphone],
                ["card", "Card", CreditCard],
                ["bank", "Net banking", Building2],
                ["cod", "Cash on delivery", Banknote],
              ].map(([id, label, Icon]) => (
                <button
                  key={id}
                  className={`group cursor-pointer relative flex min-h-[82px] flex-col items-start justify-between overflow-hidden border p-3 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(29,75,54,.12)] ${
                    method === id
                      ? "border-[#1d4b36] bg-[#1d4b36] text-white shadow-[0_10px_24px_rgba(29,75,54,.16)]"
                      : "border-[#d9d6cc] bg-[#fffefa] text-[#17211b] hover:border-[#1d4b36]"
                  }`}
                  onClick={() => setMethod(id)}
                >
                  <span
                    className={`grid h-8 w-8 place-items-center rounded-full ${
                      method === id
                        ? "bg-[#d7ef63] text-[#17211b]"
                        : "bg-[#e9efd1] text-[#1d4b36]"
                    }`}
                  >
                    <Icon size={16} />
                  </span>
                  <span className="mt-3 text-[11px] font-extrabold">
                    {label}
                  </span>
                  {method === id && (
                    <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-white/15">
                      <Check size={12} />
                    </span>
                  )}
                </button>
              ))}
            </div>
            {method === "upi" && (
              <div className="mt-5 rounded-[14px] border border-[#d9d6cc] bg-[#f4f1e9] p-5">
                <label
                  className="mb-2 block text-[9px] font-extrabold tracking-[1px] text-[#66736b]"
                  htmlFor="upi-id"
                >
                  ENTER YOUR UPI ID
                </label>
                <input
                  id="upi-id"
                  className="h-[43px] w-full border border-[#d9d6cc] bg-[#fffefa] px-3 outline-none focus:border-[#1d4b36]"
                  autoComplete="off"
                  value={upi}
                  onChange={(e) => setUpi(e.target.value)}
                  placeholder="name@bank"
                />
                {upi && !/^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(upi) && (
                  <small className="mt-1.5 block text-[10px] text-[#b6432d]">
                    Enter a valid UPI ID, like name@okaxis.
                  </small>
                )}
                <small className="mt-2 block text-[10px] text-[#66736b]">
                  Try fail@upi to preview the retry state.
                </small>
              </div>
            )}
            {method === "card" && (
              <div className="mt-5 rounded-[14px] border border-[#d9d6cc] bg-[#f4f1e9] p-5">
                <label className="mb-2 mt-4 block text-[9px] font-extrabold tracking-[1px] text-[#66736b]" htmlFor="card-number">CARD NUMBER</label>
                <input
                  id="card-number"
                  className="h-[43px] w-full border border-[#d9d6cc] bg-[#fffefa] px-3 outline-none focus:border-[#1d4b36]"
                  inputMode="numeric"
                  placeholder="1234  5678  9012  3456"
                  value={card.number}
                  onChange={(e) =>
                    setCard({
                      ...card,
                      number: e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 16)
                        .replace(/(.{4})/g, "$1 ")
                        .trim(),
                    })
                  }
                />
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div>
                    <label className="mb-2 mt-4 block text-[9px] font-extrabold tracking-[1px] text-[#66736b]" htmlFor="expiry">EXPIRY · MM/YY</label>
                    <input
                      id="expiry"
                      className="h-[43px] w-full border border-[#d9d6cc] bg-[#fffefa] px-3 outline-none focus:border-[#1d4b36]"
                      placeholder="MM/YY"
                      value={card.expiry}
                      onChange={(e) =>
                        setCard({
                          ...card,
                          expiry: e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 4)
                            .replace(/(\d{2})(\d)/, "$1/$2"),
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-2 mt-4 block text-[9px] font-extrabold tracking-[1px] text-[#66736b]" htmlFor="cvv">CVV</label>
                    <input
                      id="cvv"
                      className="h-[43px] w-full border border-[#d9d6cc] bg-[#fffefa] px-3 outline-none focus:border-[#1d4b36]"
                      type="password"
                      maxLength="4"
                      placeholder="•••"
                      value={card.cvv}
                      onChange={(e) =>
                        setCard({
                          ...card,
                          cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
                        })
                      }
                    />
                  </div>
                </div>
                <label className="mb-2 mt-4 block text-[9px] font-extrabold tracking-[1px] text-[#66736b]" htmlFor="card-name">NAME ON CARD</label>
                <input
                  id="card-name"
                  className="h-[43px] w-full border border-[#d9d6cc] bg-[#fffefa] px-3 outline-none focus:border-[#1d4b36]"
                  placeholder="As printed on card"
                  value={card.name}
                  onChange={(e) => setCard({ ...card, name: e.target.value })}
                />
                <small className="mt-2 block text-[10px] text-[#66736b]">
                  Demo only. Please don’t enter real card details.
                </small>
              </div>
            )}
            {method === "bank" && (
              <div className="mt-5 rounded-[14px] border border-[#d9d6cc] bg-[#f4f1e9] p-5">
                <label className="mb-2 mt-4 block text-[9px] font-extrabold tracking-[1px] text-[#66736b]">SELECT YOUR BANK</label>
                <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
                  {banks.slice(0, 6).map((b) => (
                    <button
                      key={b}
                      className={`min-h-[48px] border bg-[#fffefa] text-[11px] transition-all hover:border-[#1d4b36] ${bank === b ? "border-2 border-[#1d4b36] shadow-[0_6px_18px_rgba(29,75,54,.10)]" : "border-[#d9d6cc]"}`}
                      onClick={() => setBank(b)}
                    >
                      {b}
                    </button>
                  ))}
                </div>
                <label className="mb-2 mt-4 block text-[9px] font-extrabold tracking-[1px] text-[#66736b]" htmlFor="bank-select">OR CHOOSE ANOTHER</label>
                <select
                  id="bank-select"
                  className="h-[43px] w-full border border-[#d9d6cc] bg-[#fffefa] px-3 outline-none focus:border-[#1d4b36]"
                  value={bank}
                  onChange={(e) => setBank(e.target.value)}
                >
                  <option value="" disabled>
                    Select a bank
                  </option>
                  {banks.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </div>
            )}
            {method === "cod" && (
              <div className="mt-5 flex gap-4 rounded-[14px] border border-[#d9d6cc] bg-[#f4f1e9] p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#d7ef63] text-[#1d4b36]">
                  <Truck size={20} />
                </span>
                <div>
                  <b>Pay when it arrives</b>
                  <p>Cash on delivery is available on orders below ₹5,000.</p>
                  {total >= 5000 && (
                    <small className="mt-1.5 block text-[10px] text-[#b6432d]">
                      Your order is above the COD limit. Choose another payment
                      method.
                    </small>
                  )}
                </div>
              </div>
            )}
          </section>
        </div>
        <aside className="md:sticky md:top-[110px]">
          <PriceSummary compact />
          <div className="mt-3 grid gap-2 border border-[#d9d6cc] bg-[#fffefa] p-4">
            {bag.map((x) => (
              <div className="grid grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-2" key={x.id + x.variant}>
                <img className="h-[55px] w-12 object-cover" src={x.image} alt="" />
                <span className="text-[11px] font-bold">
                  {x.name}
                  <small className="mt-1 block text-[#66736b] font-normal">
                    {x.variant} · Qty {x.qty}
                  </small>
                </span>
                <b>{money(x.price * x.qty)}</b>
              </div>
            ))}
          </div>
          <Button
            className="mt-[18px] w-full cursor-pointer"
            disabled={!valid || busy || !bag.length}
            onClick={pay}
          >
            {busy ? "Securing your order…" : `Pay ${money(total)} securely`}{" "}
            <LockKeyhole size={15} />
          </Button>
          {!valid && (
            <small className="mt-2 block text-center text-[10px] text-[#66736b]">
              Complete the payment details above to continue.
            </small>
          )}
          <div className="mt-[18px] flex items-center justify-center gap-1.5 text-[10px] text-[#66736b]">
            <ShieldCheck size={15} /> Encrypted, secure checkout
          </div>
        </aside>
      </div>
    </>
  );
}
