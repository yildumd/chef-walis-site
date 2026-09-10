// Each entry: keywords used for matching, and the answer shown.
// Keep answers short — this is a quick-answer widget, not a full conversation.
// TODO: confirm exact figures with Chef Walis (lead time, service area, cancellation policy)
// before this goes live — placeholders are marked below.

const faqs = [
  {
    id: "pricing",
    keywords: ["price", "prices", "cost", "how much", "rate", "rates", "menu", "pricing"],
    question: "How much do your services cost?",
    answer:
      "Pricing depends on the service — catering, mixology, or small chops all vary by guest count and package. Check the Services page for our current menu pricing, or submit a booking request and we'll confirm a quote for your event.",
  },
  {
    id: "booking",
    keywords: ["book", "booking", "reserve", "how do i book", "hire"],
    question: "How do I book Chef Walis?",
    answer:
      "Head to the Booking page, fill in your event details (date, guest count, service), and submit. We'll confirm availability and follow up with next steps.",
  },
  {
    id: "deposit",
    keywords: ["deposit", "payment", "pay", "flutterwave", "how do i pay"],
    question: "Do I need to pay a deposit?",
    answer:
      "Yes — a deposit secures your date, paid securely online via Flutterwave when you submit your booking. The balance is settled closer to the event.",
  },
  {
    id: "lead-time",
    keywords: ["lead time", "advance", "how early", "notice", "last minute"],
    question: "How far in advance should I book?",
    answer:
      "We recommend booking as early as possible to guarantee your date, especially for larger events. [Exact lead-time guidance to be confirmed.]",
  },
  {
    id: "location",
    keywords: ["location", "area", "where", "travel", "jos", "outside jos"],
    question: "What areas do you serve?",
    answer:
      "Chef Walis is based in Jos, Plateau State. [Confirm whether events outside Jos are accommodated, and any travel fee.]",
  },
  {
    id: "dietary",
    keywords: ["dietary", "allergy", "allergies", "vegetarian", "vegan", "halal"],
    question: "Can you accommodate dietary restrictions?",
    answer:
      "Menus can typically be adjusted for dietary needs — mention any restrictions when you submit your booking and we'll confirm what's possible.",
  },
  {
    id: "guests",
    keywords: ["minimum", "guest count", "how many people", "small event", "large event"],
    question: "Is there a minimum guest count?",
    answer:
      "We cater events of various sizes, from intimate gatherings to large functions. [Confirm minimum guest count, if any.]",
  },
  {
    id: "services",
    keywords: ["services", "what do you offer", "catering", "mixology", "small chops", "after party"],
    question: "What services do you offer?",
    answer:
      "Catering Services, Mixology/Barista, On-the-Spot Small Chops, and After-Party Chops. See the Services page for full details and pricing.",
  },
  {
    id: "contact",
    keywords: ["contact", "phone", "email", "whatsapp", "reach", "talk to someone"],
    question: "How can I reach Chef Walis directly?",
    answer:
      "You'll find contact details in the footer of this site. For event-specific questions, booking through the Booking page is the fastest way to get a response.",
  },
];

export default faqs;

export function findAnswer(input) {
  const words = input.toLowerCase().split(/\W+/).filter(Boolean);
  if (words.length === 0) return null;

  let best = null;
  let bestScore = 0;

  for (const faq of faqs) {
    let score = 0;
    for (const kw of faq.keywords) {
      if (input.toLowerCase().includes(kw)) {
        score += kw.split(" ").length; // longer/more specific phrase matches score higher
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = faq;
    }
  }

  return bestScore > 0 ? best : null;
}
