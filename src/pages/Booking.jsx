import { useState } from "react";
import { useFlutterwave, closePaymentModal } from "flutterwave-react-v3";
import SectionHeading from "../components/SectionHeading";

const SERVICES = [
  { label: "Catering Services", deposit: 50000 },
  { label: "Mixology / Barista", deposit: 30000 },
  { label: "On-the-Spot Small Chops", deposit: 20000 },
  { label: "After-Party Chops", deposit: 20000 },
];

// TODO: replace with the live Flutterwave public key before launch.
// Get it from the Flutterwave dashboard → Settings → API Keys.
const FLW_PUBLIC_KEY = "FLWPUBK_TEST-REPLACE-WITH-REAL-KEY-X";

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    guests: "",
    service: SERVICES[0].label,
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const selectedService = SERVICES.find((s) => s.label === form.service);

  const config = {
    public_key: FLW_PUBLIC_KEY,
    tx_ref: `chefwalis-${Date.now()}`,
    amount: selectedService?.deposit ?? 20000,
    currency: "NGN",
    payment_options: "card,mobilemoney,ussd,banktransfer",
    customer: {
      email: form.email || "guest@example.com",
      phone_number: form.phone,
      name: form.name,
    },
    customizations: {
      title: "Chef Walis — Booking Deposit",
      description: `Deposit for ${form.service}`,
      logo: "",
    },
  };

  const handleFlutterPayment = useFlutterwave(config);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    // In production: send `form` to your backend to create a booking
    // record before triggering payment, so a confirmed booking exists
    // even before/without payment confirmation.
    setSubmitted(true);
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <p className="text-ember text-sm tracking-wide mb-3">Booking</p>
      <h1 className="font-display text-5xl mb-4">Book Chef Walis</h1>
      <p className="text-char/70 mb-14 max-w-lg">
        Tell us about your event. A deposit secures your date — the balance
        is settled closer to the event.
      </p>

      {submitted ? (
        <div className="border border-sage/40 bg-sage/10 p-8">
          <p className="font-display text-2xl mb-2">Request received</p>
          <p className="text-char/80 mb-8">
            Thanks, {form.name.split(" ")[0] || "there"} — we've noted your
            request for {form.service} on {form.date || "your chosen date"}.
            Secure your booking with a deposit below.
          </p>
          <button
            onClick={() => handleFlutterPayment({
              callback: (response) => {
                console.log(response);
                closePaymentModal();
              },
              onClose: () => {},
            })}
            className="bg-ember text-parchment px-7 py-3 text-sm tracking-wide hover:bg-ember-dark transition-colors"
          >
            Pay Deposit — ₦{selectedService.deposit.toLocaleString()}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <Field label="Full Name" name="name" value={form.name} onChange={handleChange} required />
            <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            <Field label="Phone" name="phone" value={form.phone} onChange={handleChange} required />
            <Field label="Event Date" name="date" type="date" value={form.date} onChange={handleChange} required />
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            <Field label="Estimated Guests" name="guests" type="number" value={form.guests} onChange={handleChange} />
            <div>
              <label className="block text-sm text-char/70 mb-2">Service</label>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className="w-full border border-char/20 bg-parchment px-4 py-3 text-char focus:outline-none focus:border-ember"
              >
                {SERVICES.map((s) => (
                  <option key={s.label} value={s.label}>
                    {s.label} — ₦{s.deposit.toLocaleString()} deposit
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm text-char/70 mb-2">Event Details / Notes</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              rows={4}
              className="w-full border border-char/20 bg-parchment px-4 py-3 text-char focus:outline-none focus:border-ember"
            />
          </div>
          <button
            type="submit"
            className="bg-ember text-parchment px-8 py-3 text-sm tracking-wide hover:bg-ember-dark transition-colors"
          >
            Submit Booking Request
          </button>
        </form>
      )}
    </div>
  );
}

function Field({ label, name, type = "text", value, onChange, required }) {
  return (
    <div>
      <label className="block text-sm text-char/70 mb-2">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full border border-char/20 bg-parchment px-4 py-3 text-char focus:outline-none focus:border-ember"
      />
    </div>
  );
}
