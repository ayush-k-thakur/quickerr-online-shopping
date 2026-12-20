
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Building2,
  Check,
  CreditCard,
  LockKeyhole,
  ShieldCheck,
  Smartphone,
  Truck,
  MapPin,
  PackageCheck,
  Sparkles,
  X,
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

const savedAddresses = [
  {
    id: "home",
    label: "Home",
    name: "Vivek Sharma",
    address: "14 Green Park, Near Central Market",
    city: "Delhi",
    postcode: "446000",
    phone: "9800000000",
  },
  {
    id: "work",
    label: "Work",
    name: "Vivek Sharma",
    address: "7 Business Avenue, 3rd Floor",
    city: "Delhi",
    postcode: "446000",
    phone: "9800000000",
  },
];

const savedCards = [
  { id: "visa", brand: "Visa", last4: "4242", expiry: "12/28" },
  { id: "mastercard", brand: "Mastercard", last4: "4444", expiry: "09/27" },
];

const upiApps = ["Google Pay", "PhonePe", "Paytm"];

const deliverySlots = [
  "Today · 6–8 PM",
  "Tomorrow · 10 AM–12 PM",
  "Tomorrow · 4–6 PM",
];

const addressToDetails = ({ name, address, city, postcode, phone }) => ({
  name,
  address,
  city,
  postcode,
  phone,
});

const readLastMethod = () => {
  try {
    const stored = localStorage.getItem("quickeee-payment-method");
    return paymentMethods.some(({ id }) => id === stored) ? stored : "";
  } catch (error) {
    console.warn("Unable to read the remembered payment method.", error);
    return "";
  }
};

const detectCardBrand = (number) => {
  const digits = number.replace(/\D/g, "");
  if (digits.startsWith("4")) return "Visa";

  const firstTwo = Number(digits.slice(0, 2));
  const firstFour = Number(digits.slice(0, 4));
  if (
    (firstTwo >= 51 && firstTwo <= 55) ||
    (firstFour >= 2221 && firstFour <= 2720)
  ) {
    return "Mastercard";
  }

  if (/^(60|65|81|82|508)/.test(digits)) return "RuPay";
  return "Card";
};

const validExpiry = (expiry) => {
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) return false;
  const [month, year] = expiry.split("/").map(Number);
  const now = new Date();
  const expiryYear = 2000 + year;
  return (
    expiryYear > now.getFullYear() ||
    (expiryYear === now.getFullYear() && month >= now.getMonth() + 1)
  );
};

const paymentMethods = [
  { id: "upi", label: "UPI", description: "Instant payment", Icon: Smartphone },
  { id: "card", label: "Credit / Debit", description: "Visa, Mastercard", Icon: CreditCard },
  { id: "bank", label: "Net Banking", description: "Direct bank transfer", Icon: Building2 },
  { id: "cod", label: "Cash on delivery", description: "Pay at your doorstep", Icon: Banknote },
];

const inputClass =
  "mt-2 h-12 w-full rounded-xl border border-[#deded0] bg-[#fffefa] px-3.5 text-sm font-medium text-[#17211b] outline-none transition placeholder:font-normal placeholder:text-[#a3a69d] hover:border-[#b8c5aa] focus:border-[#1d4b36] focus:ring-2 focus:ring-[#1d4b36]/10";

const labelClass =
  "block text-[10px] font-extrabold tracking-[1.2px] text-[#66736b]";

function SectionHeading({ number, icon: Icon, title, description }) {
  return (
    <div className="mb-6 flex items-start gap-3 sm:gap-4">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e8efd8] text-[#1d4b36]">
        <Icon size={19} />
      </div>

      <div className="min-w-0">
        <div className="mb-1 text-[9px] font-extrabold tracking-[1.5px] text-[#879184]">
          STEP {number}
        </div>
        <h2 className="text-lg font-bold tracking-tight text-[#17211b] sm:text-xl">
          {title}
        </h2>
        <p className="mt-1 text-xs leading-5 text-[#7d887e] sm:text-sm">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function CheckoutScreen({ navigate, onSuccess }) {
  const { bag, total } = useShop();

  const [deliveryDetails, setDeliveryDetails] = useState(() =>
    addressToDetails(savedAddresses[0]),
  );
  const [addressMode, setAddressMode] = useState("saved");
  const [selectedAddressId, setSelectedAddressId] = useState(
    savedAddresses[0].id,
  );
  const [deliverySlot, setDeliverySlot] = useState(deliverySlots[0]);

  const [method, setMethod] = useState(readLastMethod);
  const [upi, setUpi] = useState("");
  const [upiApp, setUpiApp] = useState("");
  const [bank, setBank] = useState("");
  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false);
  const [paymentError, setPaymentError] = useState("");
  const [touched, setTouched] = useState({});
  const [cardMode, setCardMode] = useState("saved");
  const [selectedSavedCard, setSelectedSavedCard] = useState(
    savedCards[0].id,
  );
  const [savedCardCvv, setSavedCardCvv] = useState("");

  const [card, setCard] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  });

  const validCard =
    card.number.replace(/\s/g, "").length === 16 &&
    validExpiry(card.expiry) &&
    /^\d{3,4}$/.test(card.cvv) &&
    card.name.trim().length > 1;
  const validSavedCard =
    !!selectedSavedCard && /^\d{3,4}$/.test(savedCardCvv);
  const cardBrand = detectCardBrand(card.number);
  const normalizedUpi = upi.trim().toLowerCase();
  const isMockFailure = normalizedUpi === "fail@upi";
  const validUpi =
    isMockFailure ||
    (/^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(normalizedUpi) && !!upiApp);

  const deliveryErrors = {
    name:
      deliveryDetails.name.trim().length > 1
        ? ""
        : "Enter the recipient's full name.",
    phone: /^\d{10}$/.test(deliveryDetails.phone)
      ? ""
      : "Enter a 10-digit mobile number.",
    address:
      deliveryDetails.address.trim().length > 5
        ? ""
        : "Enter a complete street address.",
    city:
      deliveryDetails.city.trim().length > 1
        ? ""
        : "Enter your city.",
    postcode: /^\d{6}$/.test(deliveryDetails.postcode)
      ? ""
      : "Enter a 6-digit postcode.",
    slot: deliverySlot ? "" : "Choose a delivery slot.",
  };
  const validDelivery = Object.values(deliveryErrors).every(
    (error) => !error,
  );

  const valid =
    validDelivery &&
    (method === "upi"
      ? validUpi
      : method === "card"
        ? cardMode === "saved"
          ? validSavedCard
          : validCard
        : method === "bank"
          ? !!bank
          : method === "cod"
            ? total < 5000
            : false);

  const updateDelivery = (field, value) => {
    setDeliveryDetails((details) => ({
      ...details,
      [field]: value,
    }));
  };

  const touchDelivery = (field) =>
    setTouched((current) => ({ ...current, [field]: true }));

  const selectSavedAddress = (address) => {
    setSelectedAddressId(address.id);
    setDeliveryDetails(addressToDetails(address));
    setAddressMode("saved");
  };

  const addNewAddress = () => {
    setAddressMode("new");
    setDeliveryDetails({
      name: "",
      address: "",
      city: "",
      postcode: "",
      phone: "",
    });
  };

  useEffect(() => {
    if (!bag.length) navigate("bag");
  }, [bag.length, navigate]);

  useEffect(() => {
    try {
      if (method) {
        localStorage.setItem("quickeee-payment-method", method);
      }
    } catch (error) {
      console.warn("Unable to remember the payment method.", error);
    }
  }, [method]);

  useEffect(() => {
    if (!paymentError) return undefined;

    const handleEscape = (event) => {
      if (event.key === "Escape") setPaymentError("");
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [paymentError]);

  if (!bag.length) return null;

  const pay = (isRetry = false) => {
    if (!valid || busyRef.current || !bag.length) return;

    setPaymentError("");
    busyRef.current = true;
    setBusy(true);

    setTimeout(() => {
      busyRef.current = false;
      setBusy(false);

      if (
        method === "upi" &&
        normalizedUpi === "fail@upi" &&
        !isRetry
      ) {
        setPaymentError(
          "The demo payment for fail@upi failed. Retry to complete it.",
        );
        return;
      }

      onSuccess({
        method:
          method === "upi"
            ? upiApp
              ? `UPI · ${upiApp} · ${upi}`
              : `UPI · ${upi}`
            : method === "card"
              ? cardMode === "saved"
                ? `Card ending ${
                    savedCards.find(({ id }) => id === selectedSavedCard)
                      ?.last4
                  }`
                : `Card ending ${card.number.slice(-4)}`
              : method === "bank"
                ? `Net banking · ${bank}`
                : "Cash on delivery",
      });
    }, 1300);
  };

  return (
    <main className="mx-auto max-w-[1240px] px-4 pb-24 sm:px-6 lg:px-8">
      {/* Header */}
      <PageHeading
        kicker="ALMOST AT YOUR DOOR"
        title="Checkout."
        sub="A few details and your favourites will be on their way."
        action={
          <button
            onClick={() => navigate("bag")}
            className="flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-[#deded0] bg-[#fffefa]/80 px-3 text-[11px] font-bold text-[#1d4b36] transition hover:bg-[#e9efd1] sm:px-4 sm:text-xs"
          >
            <ArrowLeft size={15} />
            Back to bag
          </button>
        }
      />

      {/* Checkout progress */}
      <div className="mt-7 flex items-center gap-3 rounded-2xl border border-[#dce3ce] bg-gradient-to-r from-[#f0f2e5] to-[#e7eed9] p-3.5 sm:mt-9 sm:p-4">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#1d4b36] text-white">
          <PackageCheck size={17} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-[#1d4b36] sm:text-sm">
            You're almost there!
          </p>
          <p className="mt-0.5 text-[10px] text-[#778474] sm:text-xs">
            Complete your details to place your order.
          </p>
        </div>
        <Sparkles size={19} className="shrink-0 text-[#c17b49]" />
      </div>

      {/* Main grid */}
      <div className="mt-7 grid grid-cols-1 items-start gap-7 lg:mt-9 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-9 xl:grid-cols-[minmax(0,1fr)_370px]">

        {/* Left column */}
        <div className="min-w-0 space-y-5">

          {/* Delivery details */}
          <section className="rounded-2xl border border-[#e0ddd3] bg-gradient-to-br from-[#fffefa] to-[#f9f8f1] p-4 shadow-[0_5px_24px_rgba(29,75,54,0.035)] sm:p-6 md:p-7">
            <SectionHeading
              number="01"
              icon={MapPin}
              title="Where should we send it?"
              description="Your things deserve a good landing."
            />

            {addressMode === "saved" && (
              <div className="mb-5 rounded-xl border border-[#dce3ce] bg-[#f2f4e9] p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[9px] font-extrabold tracking-[1.2px] text-[#1d4b36]">
                      SAVED ADDRESS · {savedAddresses.find(
                        ({ id }) => id === selectedAddressId,
                      )?.label.toUpperCase()}
                    </span>
                    <p className="mt-2 text-sm font-bold text-[#17211b]">
                      {deliveryDetails.name}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#66736b]">
                      {deliveryDetails.address}
                      <br />
                      {deliveryDetails.city} · {deliveryDetails.postcode}
                      <br />
                      {deliveryDetails.phone}
                    </p>
                  </div>
                  <Check
                    size={18}
                    className="shrink-0 rounded-full bg-[#1d4b36] p-1 text-white"
                  />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setAddressMode("choose")}
                    className="min-h-9 rounded-full border border-[#1d4b36] px-4 text-[10px] font-bold text-[#1d4b36]"
                  >
                    Change address
                  </button>
                  <button
                    type="button"
                    onClick={addNewAddress}
                    className="min-h-9 rounded-full border border-[#d3dacb] px-4 text-[10px] font-bold text-[#66736b]"
                  >
                    Add new address
                  </button>
                </div>
              </div>
            )}

            {addressMode === "choose" && (
              <div className="mb-5 grid gap-3">
                {savedAddresses.map((address) => (
                  <button
                    key={address.id}
                    type="button"
                    aria-pressed={selectedAddressId === address.id}
                    onClick={() => selectSavedAddress(address)}
                    className={`rounded-xl border p-4 text-left ${
                      selectedAddressId === address.id
                        ? "border-[#1d4b36] bg-[#edf2e3]"
                        : "border-[#deded0] bg-[#fffefa]"
                    }`}
                  >
                    <span className="text-[9px] font-extrabold tracking-[1.2px] text-[#1d4b36]">
                      {address.label.toUpperCase()}
                    </span>
                    <span className="mt-2 block text-sm font-bold">
                      {address.name}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-[#66736b]">
                      {address.address}, {address.city} · {address.postcode}
                    </span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={addNewAddress}
                  className="min-h-10 rounded-xl border border-dashed border-[#9cab96] text-xs font-bold text-[#1d4b36]"
                >
                  + Add a new address
                </button>
              </div>
            )}

            {addressMode === "new" && (
            <form
              className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2"
              autoComplete="off"
              onSubmit={(event) => {
                event.preventDefault();
                pay();
              }}
            >
              <label className={labelClass}>
                RECIPIENT NAME
                <input
                  className={inputClass}
                  name="checkout-recipient-name"
                  autoComplete="off"
                  value={deliveryDetails.name}
                  onChange={(e) => updateDelivery("name", e.target.value)}
                  onBlur={() => touchDelivery("name")}
                  aria-invalid={touched.name && !!deliveryErrors.name}
                  aria-describedby={touched.name ? "recipient-name-error" : undefined}
                  placeholder="Your full name"
                />
                {touched.name && deliveryErrors.name && (
                  <small
                    id="recipient-name-error"
                    role="alert"
                    className="mt-2 block text-[10px] text-[#b6432d]"
                  >
                    {deliveryErrors.name}
                  </small>
                )}
              </label>

              <label className={labelClass}>
                PHONE NUMBER
                <input
                  className={inputClass}
                  name="checkout-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength="10"
                  value={deliveryDetails.phone}
                  onChange={(e) =>
                    updateDelivery(
                      "phone",
                      e.target.value.replace(/\D/g, "").slice(0, 10)
                    )
                  }
                  onBlur={() => touchDelivery("phone")}
                  aria-invalid={touched.phone && !!deliveryErrors.phone}
                  aria-describedby={touched.phone ? "phone-error" : undefined}
                  placeholder="10-digit mobile number"
                />
                {touched.phone && deliveryErrors.phone && (
                  <small
                    id="phone-error"
                    role="alert"
                    className="mt-2 block text-[10px] text-[#b6432d]"
                  >
                    {deliveryErrors.phone}
                  </small>
                )}
              </label>

              <label className={`${labelClass} sm:col-span-2`}>
                STREET ADDRESS
                <input
                  className={inputClass}
                  name="checkout-street-address"
                  autoComplete="off"
                  value={deliveryDetails.address}
                  onChange={(e) => updateDelivery("address", e.target.value)}
                  onBlur={() => touchDelivery("address")}
                  aria-invalid={touched.address && !!deliveryErrors.address}
                  aria-describedby={
                    touched.address ? "street-address-error" : undefined
                  }
                  placeholder="House number, street and area"
                />
                {touched.address && deliveryErrors.address && (
                  <small
                    id="street-address-error"
                    role="alert"
                    className="mt-2 block text-[10px] text-[#b6432d]"
                  >
                    {deliveryErrors.address}
                  </small>
                )}
              </label>

              <label className={labelClass}>
                CITY
                <input
                  className={inputClass}
                  name="checkout-city"
                  autoComplete="off"
                  value={deliveryDetails.city}
                  onChange={(e) => updateDelivery("city", e.target.value)}
                  onBlur={() => touchDelivery("city")}
                  aria-invalid={touched.city && !!deliveryErrors.city}
                  aria-describedby={touched.city ? "city-error" : undefined}
                  placeholder="Enter your city"
                />
                {touched.city && deliveryErrors.city && (
                  <small
                    id="city-error"
                    role="alert"
                    className="mt-2 block text-[10px] text-[#b6432d]"
                  >
                    {deliveryErrors.city}
                  </small>
                )}
              </label>

              <label className={labelClass}>
                POSTCODE
                <input
                  className={inputClass}
                  name="checkout-postcode"
                  autoComplete="off"
                  inputMode="numeric"
                  maxLength="6"
                  value={deliveryDetails.postcode}
                  onChange={(e) =>
                    updateDelivery(
                      "postcode",
                      e.target.value.replace(/\D/g, "").slice(0, 6)
                    )
                  }
                  onBlur={() => touchDelivery("postcode")}
                  aria-invalid={
                    touched.postcode && !!deliveryErrors.postcode
                  }
                  aria-describedby={
                    touched.postcode ? "postcode-error" : undefined
                  }
                  placeholder="6-digit postcode"
                />
                {touched.postcode && deliveryErrors.postcode && (
                  <small
                    id="postcode-error"
                    role="alert"
                    className="mt-2 block text-[10px] text-[#b6432d]"
                  >
                    {deliveryErrors.postcode}
                  </small>
                )}
              </label>
              <button type="submit" className="sr-only">
                Continue with checkout
              </button>
            </form>
            )}

            <div className="mt-5 border-t border-[#e5e2d8] pt-5">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="text-[10px] font-extrabold tracking-[1.2px] text-[#66736b]">
                  DELIVERY SLOT
                </span>
                {deliverySlot && (
                  <span className="text-[10px] font-bold text-[#1d4b36]">
                    Selected
                  </span>
                )}
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                {deliverySlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={deliverySlot === slot}
                    onClick={() => {
                      setDeliverySlot(slot);
                      touchDelivery("slot");
                    }}
                    className={`min-h-12 rounded-xl border px-3 py-2 text-left text-[10px] font-bold ${
                      deliverySlot === slot
                        ? "border-[#1d4b36] bg-[#1d4b36] text-white"
                        : "border-[#deded0] bg-[#fffefa] text-[#66736b]"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              {touched.slot && deliveryErrors.slot && (
                <small role="alert" className="mt-2 block text-[10px] text-[#b6432d]">
                  {deliveryErrors.slot}
                </small>
              )}
            </div>
          </section>

          {/* Payment methods */}
          <section className="rounded-2xl border border-[#e0ddd3] bg-gradient-to-br from-[#fffefa] to-[#f9f8f1] p-4 shadow-[0_5px_24px_rgba(29,75,54,0.035)] sm:p-6 md:p-7">
            <SectionHeading
              number="02"
              icon={CreditCard}
              title="How would you like to pay?"
              description="Choose your preferred payment method."
            />

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
              {paymentMethods.map(({ id, label, description, Icon }) => {
                const selected = method === id;

                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setPaymentError("");
                      setMethod(id);
                    }}
                    aria-pressed={selected}
                    className={`group relative flex min-h-[112px] cursor-pointer flex-col items-start rounded-xl border p-3 text-left transition-all duration-200 hover:-translate-y-0.5 sm:p-4 ${
                      selected
                        ? "border-[#1d4b36] bg-[#1d4b36] text-white shadow-[0_8px_20px_rgba(29,75,54,0.13)]"
                        : "border-[#e0ddd3] bg-[#fffefa] text-[#17211b] hover:border-[#a9bba0] hover:bg-[#f3f5eb]"
                    }`}
                  >
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-xl transition ${
                        selected
                          ? "bg-[#d7ef63] text-[#1d4b36]"
                          : "bg-[#e9efd9] text-[#1d4b36]"
                      }`}
                    >
                      <Icon size={18} />
                    </span>

                    <span className="mt-3 text-[11px] font-bold leading-tight sm:text-xs">
                      {label}
                    </span>

                    <span
                      className={`mt-1 text-[9px] ${
                        selected ? "text-white/65" : "text-[#92998e]"
                      }`}
                    >
                      {description}
                    </span>

                    {selected && (
                      <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-white/15">
                        <Check size={12} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* UPI */}
            {method === "upi" && (
              <div className="mt-5 rounded-xl border border-[#dce3ce] bg-[#f2f4e9] p-4 sm:p-5">
                <span className={labelClass}>CHOOSE YOUR UPI APP</span>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {upiApps.map((app) => (
                    <button
                      key={app}
                      type="button"
                      aria-pressed={upiApp === app}
                      onClick={() => setUpiApp(app)}
                      className={`min-h-12 rounded-xl border px-2 text-[10px] font-bold ${
                        upiApp === app
                          ? "border-[#1d4b36] bg-[#1d4b36] text-white"
                          : "border-[#deded0] bg-[#fffefa] text-[#66736b]"
                      }`}
                    >
                      {app}
                    </button>
                  ))}
                </div>

                <label className={labelClass} htmlFor="upi-id">
                  <span className="mt-5 block">ENTER YOUR UPI ID</span>
                </label>

                <input
                  id="upi-id"
                  className={inputClass}
                  autoComplete="off"
                  value={upi}
                  onChange={(e) => {
                    setUpi(e.target.value);
                    setPaymentError("");
                  }}
                  aria-invalid={!!upi && !/^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(upi)}
                  placeholder="name@bank"
                />

                {upi && !/^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(upi) && (
                  <small className="mt-2 block text-[10px] text-[#b6432d]">
                    Enter a valid UPI ID, like name@okaxis.
                  </small>
                )}

                {!upiApp && !isMockFailure && (
                  <small className="mt-2 block text-[10px] text-[#b6432d]">
                    Choose a UPI app to continue.
                  </small>
                )}

                <p className="mt-2 text-[10px] text-[#7c8877]">
                  Demo only. fail@upi fails once; retry completes the payment.
                </p>
              </div>
            )}

            {/* Card */}
            {method === "card" && (
              <div className="mt-5 rounded-xl border border-[#dce3ce] bg-[#f2f4e9] p-4 sm:p-5">
                {cardMode === "saved" ? (
                  <>
                    <span className={labelClass}>SAVED CARDS</span>
                    <div className="mt-3 grid gap-2">
                      {savedCards.map((savedCard) => (
                        <button
                          key={savedCard.id}
                          type="button"
                          aria-pressed={selectedSavedCard === savedCard.id}
                          onClick={() => setSelectedSavedCard(savedCard.id)}
                          className={`flex min-h-14 items-center justify-between rounded-xl border px-4 text-left ${
                            selectedSavedCard === savedCard.id
                              ? "border-[#1d4b36] bg-[#e8efd9]"
                              : "border-[#deded0] bg-[#fffefa]"
                          }`}
                        >
                          <span>
                            <b className="block text-xs text-[#17211b]">
                              {savedCard.brand} •••• {savedCard.last4}
                            </b>
                            <small className="mt-1 block text-[10px] text-[#66736b]">
                              Expires {savedCard.expiry}
                            </small>
                          </span>
                          {selectedSavedCard === savedCard.id && (
                            <Check size={16} className="text-[#1d4b36]" />
                          )}
                        </button>
                      ))}
                    </div>

                    <label className={`${labelClass} mt-4`} htmlFor="saved-card-cvv">
                      CVV FOR SELECTED CARD
                    </label>
                    <input
                      id="saved-card-cvv"
                      className={inputClass}
                      type="password"
                      inputMode="numeric"
                      maxLength="4"
                      value={savedCardCvv}
                      onChange={(e) =>
                        setSavedCardCvv(
                          e.target.value.replace(/\D/g, "").slice(0, 4),
                        )
                      }
                      placeholder="•••"
                    />
                    {savedCardCvv && !/^\d{3,4}$/.test(savedCardCvv) && (
                      <small role="alert" className="mt-2 block text-[10px] text-[#b6432d]">
                        Enter a valid 3 or 4-digit CVV.
                      </small>
                    )}
                    <button
                      type="button"
                      onClick={() => setCardMode("new")}
                      className="mt-4 text-[10px] font-bold text-[#1d4b36] underline"
                    >
                      Use a new card
                    </button>
                  </>
                ) : (
                  <>
                    <div className="mb-5 flex items-center justify-between">
                      <span className={labelClass}>NEW CARD INFORMATION</span>
                      <span className="text-[10px] font-bold text-[#1d4b36]">
                        {cardBrand}
                      </span>
                    </div>

                    <label className={labelClass} htmlFor="card-number">
                      CARD NUMBER
                    </label>
                    <input
                      id="card-number"
                      className={inputClass}
                      inputMode="numeric"
                      placeholder="1234 5678 9012 3456"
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
                    {card.number &&
                      card.number.replace(/\s/g, "").length !== 16 && (
                        <small role="alert" className="mt-2 block text-[10px] text-[#b6432d]">
                          Enter a 16-digit card number.
                        </small>
                      )}

                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div>
                        <label className={labelClass} htmlFor="expiry">
                          EXPIRY DATE
                        </label>
                        <input
                          id="expiry"
                          className={inputClass}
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
                        {card.expiry && !validExpiry(card.expiry) && (
                          <small role="alert" className="mt-2 block text-[10px] text-[#b6432d]">
                            Enter a valid future date.
                          </small>
                        )}
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="cvv">
                          CVV
                        </label>
                        <input
                          id="cvv"
                          className={inputClass}
                          type="password"
                          inputMode="numeric"
                          maxLength="4"
                          placeholder="•••"
                          value={card.cvv}
                          onChange={(e) =>
                            setCard({
                              ...card,
                              cvv: e.target.value
                                .replace(/\D/g, "")
                                .slice(0, 4),
                            })
                          }
                        />
                      </div>
                    </div>

                    <label className={`${labelClass} mt-4 block`} htmlFor="card-name">
                      NAME ON CARD
                    </label>
                    <input
                      id="card-name"
                      className={inputClass}
                      placeholder="As printed on card"
                      value={card.name}
                      onChange={(e) =>
                        setCard({ ...card, name: e.target.value })
                      }
                    />

                    <button
                      type="button"
                      onClick={() => setCardMode("saved")}
                      className="mt-4 text-[10px] font-bold text-[#1d4b36] underline"
                    >
                      Use a saved card
                    </button>
                    <p className="mt-3 text-[10px] text-[#7c8877]">
                      Demo only. Please don't enter real card details.
                    </p>
                  </>
                )}
              </div>
            )}

            {/* Net banking */}
            {method === "bank" && (
              <div className="mt-5 rounded-xl border border-[#dce3ce] bg-[#f2f4e9] p-4 sm:p-5">
                <label className={labelClass}>SELECT YOUR BANK</label>

                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {banks.slice(0, 6).map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBank(b)}
                      className={`min-h-11 rounded-lg border px-2 text-[10px] font-semibold transition sm:text-xs ${
                        bank === b
                          ? "border-[#1d4b36] bg-[#1d4b36] text-white"
                          : "border-[#e0ddd3] bg-[#fffefa] text-[#465449] hover:border-[#1d4b36]"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>

                <label
                  className={`${labelClass} mt-5 block`}
                  htmlFor="bank-select"
                >
                  OR CHOOSE ANOTHER BANK
                </label>

                <select
                  id="bank-select"
                  className={inputClass}
                  value={bank}
                  onChange={(e) => setBank(e.target.value)}
                >
                  <option value="">Select a bank</option>
                  {banks.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* COD */}
            {method === "cod" && (
              <div className="mt-5 flex gap-3 rounded-xl border border-[#dce3ce] bg-[#f2f4e9] p-4 sm:gap-4 sm:p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#d7ef63] text-[#1d4b36]">
                  <Truck size={19} />
                </span>

                <div>
                  <b className="text-sm text-[#1d4b36]">
                    Pay when it arrives
                  </b>
                  <p className="mt-1 text-xs leading-5 text-[#778474]">
                    Pay in cash when your order reaches your doorstep.
                  </p>

                  {total >= 5000 && (
                    <small className="mt-2 block text-[10px] text-[#b6432d]">
                      Your order is above the COD limit. Choose another payment
                      method.
                    </small>
                  )}
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right column: order summary */}
        <aside className="hidden min-w-0 lg:block lg:sticky lg:top-24">
          <div className="overflow-hidden rounded-2xl border border-[#deded0] bg-gradient-to-br from-[#fffefa] to-[#f3f3e9] p-4 shadow-[0_8px_30px_rgba(29,75,54,0.05)] sm:p-5">
            <div className="mb-5 flex items-center justify-between border-b border-[#e5e2d8] pb-4">
              <div>
                <span className="text-[9px] font-extrabold tracking-[1.5px] text-[#899188]">
                  THE GOOD CHOICES
                </span>
                <h2 className="mt-1 text-xl font-bold tracking-tight text-[#17211b]">
                  Your order
                </h2>
              </div>

              <div className="grid h-10 w-10 place-items-center rounded-full bg-[#e9efd1] text-[#1d4b36]">
                <PackageCheck size={19} />
              </div>
            </div>

            <PriceSummary compact />

            <div className="my-5 border-t border-[#e5e2d8] pt-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[10px] font-extrabold tracking-[1px] text-[#66736b]">
                  YOUR ITEMS
                </span>
                <span className="text-[10px] text-[#92998e]">
                  {bag.reduce((sum, item) => sum + item.qty, 0)} items
                </span>
              </div>

              <div className="max-h-[280px] space-y-3 overflow-y-auto pr-1">
                {bag.map((item) => (
                  <div
                    className="flex items-center gap-3"
                    key={item.id + item.variant}
                  >
                    <div className="relative h-[58px] w-[48px] shrink-0 overflow-hidden rounded-lg bg-[#eeece3]">
                      <img
                        className="h-full w-full object-cover"
                        src={item.image}
                        alt={item.name}
                      />
                      <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-[#1d4b36] px-1 text-[9px] font-bold text-white">
                        {item.qty}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-[#17211b]">
                        {item.name}
                      </p>
                      <p className="mt-1 truncate text-[10px] text-[#899188]">
                        {item.variant}
                      </p>
                    </div>

                    <b className="shrink-0 text-xs text-[#1d4b36]">
                      {money(item.price * item.qty)}
                    </b>
                  </div>
                ))}
              </div>
            </div>

            <Button
              className="mt-2 w-full cursor-pointer"
              disabled={!valid || busy || !bag.length}
              onClick={() => pay(false)}
            >
              {busy ? (
                "Securing your order…"
              ) : (
                <>
                  Pay {money(total)} securely
                  <ArrowRight size={16} />
                </>
              )}
            </Button>

            {!valid && (
              <p className="mt-3 text-center text-[10px] leading-5 text-[#899188]">
                Complete your delivery and payment details to continue.
              </p>
            )}

            <div className="mt-4 flex items-center justify-center gap-2 border-t border-[#e5e2d8] pt-4 text-[10px] text-[#7c8877]">
              <ShieldCheck size={15} className="text-[#1d4b36]" />
              Secure checkout experience
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-[#899188]">
            <LockKeyhole size={13} />
            Your checkout details stay private.
          </div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#deded0] bg-[#fffefa]/95 px-4 py-3 shadow-[0_-12px_35px_rgba(31,45,36,.12)] backdrop-blur-lg lg:hidden">
        <div className="mx-auto flex max-w-[1240px] items-center gap-3">
          <div className="min-w-0 flex-1">
            <span className="block text-[9px] font-extrabold tracking-[1.2px] text-[#66736b]">
              FINAL AMOUNT
            </span>
            <b className="mt-0.5 block text-lg text-[#1d4b36]">
              {money(total)}
            </b>
          </div>
          <Button
            className="shrink-0 cursor-pointer"
            disabled={!valid || busy || !bag.length}
            onClick={() => pay(false)}
          >
            {busy ? "Processing…" : `Pay ${money(total)} securely`}
          </Button>
        </div>
      </div>

      {paymentError && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#17211b]/65 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setPaymentError("");
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="payment-failure-title"
            aria-describedby="payment-failure-description"
            className="w-full max-w-[430px] rounded-[24px] border border-white/30 bg-[#fffefa] p-6 text-center shadow-[0_25px_100px_rgba(0,0,0,.28)] sm:p-8"
          >
            <button
              type="button"
              aria-label="Close payment failure"
              onClick={() => setPaymentError("")}
              className="ml-auto grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[#deded0] text-[#66736b]"
            >
              <X size={16} />
            </button>

            <div className="mx-auto mt-2 grid h-16 w-16 place-items-center rounded-full bg-[#f8ded4] text-[#a83d25]">
              <X size={28} strokeWidth={2.5} />
            </div>

            <h2
              id="payment-failure-title"
              className="mt-5 text-xl font-bold text-[#17211b]"
            >
              Payment unsuccessful
            </h2>
            <p
              id="payment-failure-description"
              className="mt-3 text-sm leading-6 text-[#66736b]"
            >
              {paymentError}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setPaymentError("")}
                className="min-h-12 flex-1 rounded-full border border-[#d7d8ce] text-xs font-bold text-[#66736b]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => pay(true)}
                className="min-h-12 flex-1 rounded-full bg-[#a83d25] text-xs font-bold text-white disabled:opacity-50"
              >
                Retry payment
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
