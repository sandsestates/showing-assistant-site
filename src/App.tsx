import React, { useMemo, useState } from "react";
import { Check, CalendarClock, CarFront, CreditCard, MapPin, Phone, Mail, Info, Sparkles, Clock, Shield, GaugeCircle } from "lucide-react";

/**
 * Showing Assistant Packages – One-Page React Site
 * Tailwind + lucide-react, Vite build
 */

// ---- CONFIG: Edit these to your real links + contact info ----
const BUSINESS = {
  name: "S&S Estates – Showing Assistant",
  phone: "(404) 555-0199",
  email: "hello@sandsestates.com",
  baseCity: "Smyrna / Atlanta",
  baseZip: "30080",
  calendly: "https://calendly.com/yourusername/showing", // TODO: replace
};

const STRIPE_LINKS: Record<string, string> = {
  starter: "https://buy.stripe.com/test_starter", // TODO: replace with Stripe Payment Link
  standard: "https://buy.stripe.com/test_standard",
  premium: "https://buy.stripe.com/test_premium",
  elite: "https://buy.stripe.com/test_elite",
};

// Pricing + policy knobs centralized here for easy edits
const POLICY = {
  includedRadiusMilesByTier: {
    starter: 10,
    standard: 15,
    premium: 20,
    elite: 25,
  },
  extraMileageRateByTier: {
    starter: 0.6,
    standard: 0.55,
    premium: 0.5,
    elite: 0.45,
  },
  extraShowingRateByTier: {
    starter: 60,
    standard: 55,
    premium: 50,
    elite: 45,
  },
  rushMultiplier: 1.3, // < 12 hours notice
  weekendSurchargePct: 0.15, // evenings/weekends/holidays
  expiry: "All packages expire 30 days from purchase. Unused showings do not roll over.",
  cancel: "Cancellations within 12 hours count as a showing. No-fee reschedule > 12 hours.",
  travel: "Round-trip mileage measured from Smyrna, GA 30080 (fastest route).",
};

const TIERS = [
  {
    id: "starter",
    name: "Starter",
    shows: 4,
    price: 240,
    badge: "Try me",
  },
  {
    id: "standard",
    name: "Standard",
    shows: 8,
    price: 440,
    badge: "Most popular",
  },
  {
    id: "premium",
    name: "Premium",
    shows: 12,
    price: 620,
    badge: "Best value",
  },
  {
    id: "elite",
    name: "Elite / Team",
    shows: 20,
    price: 980,
  },
] as const;

type TierId = typeof TIERS[number]["id"];

function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-600" />
          <span className="font-semibold tracking-tight">{BUSINESS.name}</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#pricing" className="hover:text-indigo-600">Pricing</a>
          <a href="#calculator" className="hover:text-indigo-600">Mileage</a>
          <a href="#how" className="hover:text-indigo-600">How it works</a>
          <a href="#faq" className="hover:text-indigo-600">FAQ</a>
        </nav>
        <div className="flex items-center gap-3">
          <a href={`tel:${BUSINESS.phone}`} className="inline-flex items-center gap-2 text-sm">
            <Phone className="w-4 h-4" /> <span className="hidden sm:inline">Call</span>
          </a>
          <a href={`mailto:${BUSINESS.email}`} className="inline-flex items-center gap-2 text-sm">
            <Mail className="w-4 h-4" /> <span className="hidden sm:inline">Email</span>
          </a>
          <a href="#pricing" className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-sm shadow hover:bg-indigo-700">Buy package</a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-gradient-to-b from-indigo-50 to-white">
      <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
            Reliable Showing Assistant Packages for <span className="text-indigo-600">Metro Atlanta</span>
          </h1>
          <p className="mt-4 text-slate-600 text-lg">
            Book a set number of showings each month. Simple pricing. Transparent mileage. Fast scheduling.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#pricing" className="px-5 py-3 rounded-2xl bg-indigo-600 text-white shadow hover:bg-indigo-700 inline-flex items-center gap-2">
              <CreditCard className="w-5 h-5" /> Choose a Package
            </a>
            <a href={BUSINESS.calendly} target="_blank" rel="noreferrer" className="px-5 py-3 rounded-2xl border hover:bg-slate-50 inline-flex items-center gap-2">
              <CalendarClock className="w-5 h-5" /> Schedule (Calendly)
            </a>
          </div>
          <ul className="mt-6 space-y-2 text-slate-700">
            <li className="flex items-start gap-2"><Check className="mt-1 w-4 h-4 text-green-600"/> 24–48 hr notice windows; rush available</li>
            <li className="flex items-start gap-2"><Check className="mt-1 w-4 h-4 text-green-600"/> Licensed assistant, feedback notes after each showing</li>
            <li className="flex items-start gap-2"><Check className="mt-1 w-4 h-4 text-green-600"/> Packages expire monthly; add-ons anytime</li>
          </ul>
        </div>
        <div className="relative">
          <div className="absolute -inset-3 bg-indigo-100/60 blur-2xl rounded-full" />
          <div className="relative rounded-3xl border shadow-sm bg-white p-6 grid gap-4">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-indigo-600"/>
              <div>
                <div className="font-semibold">Base: {BUSINESS.baseCity}</div>
                <div className="text-sm text-slate-500">ZIP {BUSINESS.baseZip}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-indigo-600"/>
              <div className="text-sm text-slate-700">Evenings & weekends available (+15%)</div>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-indigo-600"/>
              <div className="text-sm text-slate-700">Insured & professional standards</div>
            </div>
            <div className="flex items-center gap-3">
              <GaugeCircle className="w-5 h-5 text-indigo-600"/>
              <div className="text-sm text-slate-700">Mileage billed beyond included radius</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TierCard({ tier }: { tier: typeof TIERS[number] }) {
  const includedMiles = POLICY.includedRadiusMilesByTier[tier.id as TierId];
  const extraMileageRate = POLICY.extraMileageRateByTier[tier.id as TierId];
  const extraShowingRate = POLICY.extraShowingRateByTier[tier.id as TierId];
  const buyHref = STRIPE_LINKS[tier.id];

  return (
    <div className="rounded-3xl border shadow-sm p-6 bg-white relative">
      {tier.badge && (
        <div className="absolute -top-3 right-4 bg-indigo-600 text-white text-xs px-2 py-1 rounded-full shadow">{tier.badge}</div>
      )}
      <h3 className="text-xl font-semibold">{tier.name}</h3>
      <div className="mt-2 text-3xl font-bold tracking-tight">${tier.price}<span className="text-base font-medium text-slate-500">/mo</span></div>
      <div className="mt-2 text-sm text-slate-600">Includes {tier.shows} showings (1 hr each)</div>
      <ul className="mt-4 space-y-2 text-sm">
        <li className="flex items-start gap-2"><Check className="mt-0.5 w-4 h-4 text-green-600"/> {includedMiles} miles round-trip included</li>
        <li className="flex items-start gap-2"><CarFront className="mt-0.5 w-4 h-4 text-slate-700"/> ${extraMileageRate.toFixed(2)}/mile beyond radius</li>
        <li className="flex items-start gap-2"><CalendarClock className="mt-0.5 w-4 h-4 text-slate-700"/> Extra showings ${extraShowingRate} each</li>
      </ul>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <a href={buyHref} target="_blank" rel="noreferrer" className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-center hover:bg-indigo-700 inline-flex items-center justify-center gap-2">
          <CreditCard className="w-4 h-4"/> Buy
        </a>
        <a href={BUSINESS.calendly} target="_blank" rel="noreferrer" className="px-4 py-2.5 rounded-xl border text-center hover:bg-slate-50 inline-flex items-center justify-center gap-2">
          <CalendarClock className="w-4 h-4"/> Schedule
        </a>
      </div>
      <p className="mt-3 text-xs text-slate-500">{POLICY.expiry}</p>
    </div>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Monthly Packages</h2>
          <p className="mt-2 text-slate-600">Clear tiers, Atlanta‑friendly mileage, easy add‑ons.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {TIERS.map((t) => <TierCard key={t.id} tier={t} />)}
        </div>
        <p className="mt-6 text-center text-sm text-slate-500">Evenings/weekends/holidays +15%. Rush (&lt;12 hrs) +30%.
        </p>
      </div>
    </section>
  );
}

function MileageCalculator() {
  const [tier, setTier] = useState<TierId>("standard");
  const [roundTripMiles, setRoundTripMiles] = useState(18);
  const included = POLICY.includedRadiusMilesByTier[tier];
  const extraRate = POLICY.extraMileageRateByTier[tier];
  const extras = Math.max(0, roundTripMiles - included);
  const extraCost = useMemo(() => Number((extras * extraRate).toFixed(2)), [extras, extraRate]);

  return (
    <section id="calculator" className="py-16">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-center">Mileage Estimator</h2>
        <p className="mt-2 text-center text-slate-600">Estimate any extra mileage cost for a single showing.</p>
        <div className="mt-8 rounded-3xl border shadow-sm p-6 bg-white grid gap-4">
          <div className="grid md:grid-cols-3 gap-4">
            <label className="grid gap-1 text-sm">
              <span className="font-medium">Tier</span>
              <select value={tier} onChange={(e)=>setTier(e.target.value as TierId)} className="border rounded-xl px-3 py-2">
                {TIERS.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </label>
            <label className="grid gap-1 text-sm md:col-span-2">
              <span className="font-medium">Round‑trip miles</span>
              <input type="number" min={0} value={roundTripMiles} onChange={(e)=>setRoundTripMiles(parseFloat(e.target.value || '0'))} className="border rounded-xl px-3 py-2"/>
            </label>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-700">
            <Info className="w-4 h-4"/> Included radius for this tier: <strong className="ml-1">{included} miles</strong>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 grid md:grid-cols-3 gap-4 items-center">
            <div>
              <div className="text-xs uppercase text-slate-500">Extra miles</div>
              <div className="text-2xl font-semibold">{extras}</div>
            </div>
            <div>
              <div className="text-xs uppercase text-slate-500">Rate</div>
              <div className="text-2xl font-semibold">${extraRate.toFixed(2)}/mi</div>
            </div>
            <div>
              <div className="text-xs uppercase text-slate-500">Estimated extra cost</div>
              <div className="text-2xl font-semibold">${extraCost.toFixed(2)}</div>
            </div>
          </div>
          <p className="text-xs text-slate-500">{POLICY.travel}</p>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="py-16 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-center">How it works</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="rounded-3xl border bg-white p-6 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">1</div>
            <h3 className="mt-3 font-semibold">Choose a package</h3>
            <p className="text-slate-600 text-sm mt-1">Pick the tier that matches your monthly buyer traffic. Purchase via secure checkout.</p>
          </div>
          <div className="rounded-3xl border bg-white p-6 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">2</div>
            <h3 className="mt-3 font-semibold">Schedule your showings</h3>
            <p className="text-slate-600 text-sm mt-1">Use Calendly to book with 24–48 hrs notice. Rush available for an added fee.</p>
          </div>
          <div className="rounded-3xl border bg-white p-6 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">3</div>
            <h3 className="mt-3 font-semibold">We handle the doors</h3>
            <p className="text-slate-600 text-sm mt-1">Licensed assistant opens the door, manages access, and sends feedback notes after.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="py-16">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-center">FAQ</h2>
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl border p-6 bg-white shadow-sm">
            <h3 className="font-semibold">Do showings roll over?</h3>
            <p className="text-slate-600 text-sm mt-1">No. {POLICY.expiry}</p>
          </div>
          <div className="rounded-3xl border p-6 bg-white shadow-sm">
            <h3 className="font-semibold">What areas are included?</h3>
            <p className="text-slate-600 text-sm mt-1">{POLICY.travel}</p>
          </div>
          <div className="rounded-3xl border p-6 bg-white shadow-sm">
            <h3 className="font-semibold">What’s the cancellation policy?</h3>
            <p className="text-slate-600 text-sm mt-1">{POLICY.cancel}</p>
          </div>
          <div className="rounded-3xl border p-6 bg-white shadow-sm">
            <h3 className="font-semibold">What if I need more showings?</h3>
            <p className="text-slate-600 text-sm mt-1">Go beyond your tier anytime—additional showings are billed per‑show as listed in each package.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 border-t">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-6 items-start">
        <div>
          <div className="font-semibold">{BUSINESS.name}</div>
          <div className="text-sm text-slate-600">Professional showing support for Atlanta agents.</div>
        </div>
        <div className="text-sm text-slate-700">
          <div className="font-medium">Contact</div>
          <div className="flex items-center gap-2 mt-1"><Phone className="w-4 h-4"/> {BUSINESS.phone}</div>
          <div className="flex items-center gap-2 mt-1"><Mail className="w-4 h-4"/> {BUSINESS.email}</div>
        </div>
        <div className="text-xs text-slate-500">
          <div>Terms: {POLICY.expiry}</div>
          <div>{POLICY.cancel}</div>
          <div>Rush: <strong>+30%</strong> under 12 hrs. Evenings/weekends/holidays: <strong>+15%</strong>.</div>
          <div className="mt-2">© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}

export default function Website() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Hero />
      <Pricing />
      <MileageCalculator />
      <HowItWorks />
      <FAQ />
      <Footer />
    </div>
  );
}

export default Website
