/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BRAND } from '../../config/site';
import React, { useState } from 'react';
import { Mail, Phone, MapPin, HelpCircle, Truck, Ship, Fuel, CheckCircle } from 'lucide-react';

import { CONTACT } from '../../config/site';
import { FAQ_ITEMS } from '../../data/faq';
import NavLink from '../NavLink';

interface NavProp {
  onNavigate?: (view: string, params?: Record<string, string>) => void;
}

// =============== FAQ VIEW ===============
export function FAQView({ onNavigate }: NavProp) {
  const faqs = FAQ_ITEMS;

  return (
    <div id="faq-page" className="max-w-4xl mx-auto py-10 px-4 sm:px-6">
      <div className="text-center space-y-3 mb-12">
        <HelpCircle className="w-12 h-12 text-sky-800 mx-auto" />
        <h1 className="font-sans font-extrabold text-slate-900 text-3xl sm:text-4xl tracking-tight">Outboard Motor FAQ: Shaft Length, Engine Size, PDI &amp; Delivery</h1>
        <p className="text-base text-slate-500 max-w-xl mx-auto">
          Need help choosing a shaft length, engine size or delivery option? Browse our answers to the most common outboard motor questions below.
        </p>
      </div>

      <div className="space-y-6">
        {faqs.map((f, i) => (
          <div key={i} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm space-y-2 hover:border-slate-300 transition">
            <h2 className="font-sans font-bold text-slate-900 text-base flex gap-2.5 items-start">
              <span className="text-sky-800 font-mono text-xs mt-1">Q{i+1}.</span>
              <span>{f.q}</span>
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 pl-7">{f.a}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 p-6 bg-slate-50 border border-slate-200 rounded-2xl text-center space-y-3">
        <h2 className="font-bold text-slate-900 text-base">Have a specific vessel inquiry?</h2>
        <p className="text-xs text-slate-600 max-w-md mx-auto">
          Our team in Cowes can provide tailored shaft matching, propeller pitch guidance, and rigging specs.
        </p>
        <NavLink
          view="contact"
          className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition cursor-pointer"
        >
          Contact Rigging Engineers &rarr;
        </NavLink>
      </div>
    </div>
  );
}

// =============== CONTACT VIEW ===============
export function ContactView({ onNavigate }: NavProp) {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    hull: '',
    shaft: 'Short Shaft (S) - 15"',
    message: ''
  });

  const updateField = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Failed to send enquiry.');
      }
      setSubmitted(true);
    } catch (err: any) {
      setSubmitError(err?.message || 'Something went wrong sending your enquiry. Please try again or call us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="contact-page" className="max-w-5xl mx-auto py-10 px-4 sm:px-6">
      <div className="text-center space-y-3 mb-12">
        <Mail className="w-12 h-12 text-sky-800 mx-auto" />
        <h1 className="font-sans font-extrabold text-slate-900 text-3xl sm:text-4xl tracking-tight">Connect with Boating Experts</h1>
        <p className="text-base text-slate-500 max-w-lg mx-auto">
          Planning a boat upgrade, auxiliary sizing, or bulk fleet procurement? Our Cowes head office is ready to field your call.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info Card */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 space-y-6 shadow-xl lg:col-span-1">
          <div className="space-y-2">
            <h2 className="text-lg font-bold">Cowes Head Office</h2>
            <p className="text-xs text-slate-400">Located at the world-famous yachting focal point on the Medina River.</p>
          </div>

          <div className="space-y-4 text-sm font-sans">
            <div className="flex gap-3.5 items-start">
              <MapPin className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-200">Solent Marine Outboards</p>
                <p className="text-xs text-slate-400">Cowes Yacht Haven, High Street</p>
                <p className="text-xs text-slate-400">Cowes, Isle of Wight</p>
                <p className="text-xs text-slate-400">PO31 7BD</p>
              </div>
            </div>

            <div className="flex gap-3.5 items-center">
              <Phone className="w-5 h-5 text-sky-400 shrink-0" />
              <div>
                <p className="font-semibold text-slate-200">{CONTACT.phone}</p>
                <p className="text-[10px] text-slate-400">Mon - Fri: 08:30 - 17:30</p>
              </div>
            </div>

            <div className="flex gap-3.5 items-center">
              <Mail className="w-5 h-5 text-sky-400 shrink-0" />
              <div>
                <p className="font-semibold text-slate-200">{CONTACT.email}</p>
                <p className="text-[10px] text-slate-400">24 Hour response timeframe</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-1 text-xs">
            <p className="font-bold text-sky-400 uppercase tracking-widest text-[9px]">PDI Workshop Sump Fill Notice</p>
            <p className="text-slate-400 leading-snug">
              Engines purchased online can also be set up and collected hot in-person at our Cowes marina workshop with sump filling fully ready.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm lg:col-span-2">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center py-10 space-y-4 text-center">
              <CheckCircle className="w-16 h-16 text-emerald-500" />
              <div className="space-y-1">
                <h3 className="font-sans font-bold text-slate-900 text-xl">Rigging Request Dispatched</h3>
                <p className="text-sm text-slate-500">Thank you for your enquiry. A factory-certified advisor will contact you by telephone or email within 2-4 working hours.</p>
              </div>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 transition cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-sans font-bold text-slate-900 text-lg mb-1">Send a Message / Inquire</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Your Full Name</label>
                  <input
                    type="text"
                    id="contact-name"
                    required
                    value={form.name}
                    onChange={updateField('name')}
                    className="block w-full border border-slate-300 rounded-md p-2 text-sm bg-white text-slate-900 focus:ring-sky-500"
                    placeholder="e.g. Admiral John Smith"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">UK Contact Telephone</label>
                  <input
                    type="tel"
                    id="contact-phone"
                    required
                    value={form.phone}
                    onChange={updateField('phone')}
                    className="block w-full border border-slate-300 rounded-md p-2 text-sm bg-white text-slate-900 focus:ring-sky-500"
                    placeholder="e.g. +44 7123 456789"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Email Address</label>
                <input
                  type="email"
                  id="contact-email"
                  required
                  value={form.email}
                  onChange={updateField('email')}
                  className="block w-full border border-slate-300 rounded-md p-2 text-sm bg-white text-slate-900 focus:ring-sky-500"
                  placeholder="e.g. john.smith@boatmail.co.uk"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-hull" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Vessel / Hull specification</label>
                  <input
                    type="text"
                    id="contact-hull"
                    value={form.hull}
                    onChange={updateField('hull')}
                    className="block w-full border border-slate-300 rounded-md p-2 text-sm bg-white text-slate-900 focus:ring-sky-500"
                    placeholder="e.g. Brig Falcon RIB / Yacht Aux"
                  />
                </div>
                <div>
                  <label htmlFor="contact-shaft" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Interested Shaft</label>
                  <select
                    id="contact-shaft"
                    value={form.shaft}
                    onChange={updateField('shaft')}
                    className="block w-full border border-slate-300 rounded-md p-2 text-sm bg-white text-slate-900 focus:ring-sky-500"
                  >
                    <option>Short Shaft (S) - 15"</option>
                    <option>Long Shaft (L) - 20"</option>
                    <option>Extra Long (XL) - 25"</option>
                    <option>Not sure - please advise</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-msg" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Details of inquiry / Rigging requirements</label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  required
                  value={form.message}
                  onChange={updateField('message')}
                  className="block w-full border border-slate-300 rounded-md p-2 text-sm bg-white text-slate-900 focus:ring-sky-500"
                  placeholder="Describe your vessel, safety requirements, budget, or model requests..."
                ></textarea>
              </div>

              {submitError && (
                <div className="p-3 rounded-md bg-red-50 border border-red-200 text-red-700 text-xs">{submitError}</div>
              )}

              <button
                type="submit"
                id="contact-submit-btn"
                disabled={isSubmitting}
                className="w-full bg-slate-900 text-white rounded-lg py-2.5 text-sm font-semibold hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed transition shadow-sm cursor-pointer"
              >
                {isSubmitting ? 'Sending...' : 'Dispatch Commission Request'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// =============== ABOUT VIEW ===============
export function AboutView({ onNavigate }: NavProp) {
  return (
    <div id="about-page" className="max-w-4xl mx-auto py-10 px-4 sm:px-6 space-y-12">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
        <NavLink view="home" className="hover:text-sky-700">Home</NavLink>
        <span aria-hidden="true">/</span>
        <span className="text-slate-800 font-semibold">About</span>
      </nav>

      <div className="text-center space-y-4">
        <Ship className="w-12 h-12 text-sky-800 mx-auto" />
        <h1 className="font-sans font-extrabold text-slate-900 text-3xl sm:text-4xl tracking-tight">About Solent Marine Outboards UK</h1>
        <p className="text-base text-slate-500 max-w-2xl mx-auto">
          Solent Marine Outboards UK is a Cowes-based outboard motor dealer, supplying new and used Yamaha, Suzuki, Honda, Mercury and Tohatsu petrol engines and new electric propulsion to boaters across the UK.
        </p>
      </div>

      <section className="space-y-4" aria-labelledby="about-story">
        <h2 id="about-story" className="font-sans font-bold text-slate-900 text-xl">Who we are</h2>
        <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
          Solent Marine was established in 2011 in Cowes on the Isle of Wight, at the heart of British yacht racing and boat building on the Solent. We started by servicing yacht tenders and safety craft, and we know how much depends on an outboard that starts first time and keeps running.
        </p>
        <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
          We are an authorised Yamaha Marine and Suzuki Outboards UK dealer (appointed in 2016) and also supply Honda, Mercury and Tohatsu outboards, along with electric propulsion from ePropulsion, Torqeedo, TEMO, Haswing, Minn Kota and Blade Electric. In 2020 we introduced tracked UK-wide pallet delivery with a certified Pre-Delivery Inspection, and in 2024 we expanded our electric outboard range.
        </p>
        <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
          Our registered address is Cowes Yacht Haven, High Street, Cowes, Isle of Wight, PO31 7BD. You can reach us on WhatsApp or phone at 07577 298720 or by email at sales@solentmarineoutboards.co.uk.
        </p>
      </section>

      <section className="space-y-4" aria-labelledby="about-difference">
        <h2 id="about-difference" className="font-sans font-bold text-slate-900 text-xl">What makes us different</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
          <li className="bg-slate-50 border border-slate-200 rounded-xl p-4"><strong>Pre-Delivery Inspection on every new engine.</strong> Each new outboard is unboxed, checked and tank-tested before dispatch.</li>
          <li className="bg-slate-50 border border-slate-200 rounded-xl p-4"><strong>Authorised dealer warranties.</strong> New engines carry the UK manufacturer warranty, up to five years on many models.</li>
          <li className="bg-slate-50 border border-slate-200 rounded-xl p-4"><strong>A dedicated electric range.</strong> Outboards, pod drives, batteries and accessories from six electric brands.</li>
          <li className="bg-slate-50 border border-slate-200 rounded-xl p-4"><strong>Practical technical advice.</strong> Help with shaft length, power and rigging before you buy, by WhatsApp, phone or email.</li>
        </ul>
      </section>

      <section className="space-y-4" aria-labelledby="about-timeline">
        <h2 id="about-timeline" className="font-sans font-bold text-slate-900 text-xl">Milestones</h2>
        <ol className="space-y-3 border-l-2 border-sky-200 pl-5">
          {BRAND.milestones.map((m) => (
            <li key={m.year} className="text-sm text-slate-700"><span className="font-bold text-sky-800 mr-2">{m.year}</span>{m.event}</li>
          ))}
        </ol>
      </section>

      <section className="space-y-3" aria-labelledby="about-coverage">
        <h2 id="about-coverage" className="font-sans font-bold text-slate-900 text-xl">Where we deliver</h2>
        <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
          We deliver across the UK, including England, Wales, Scotland and the islands, with free UK mainland delivery on orders over £500. Around the Solent we regularly supply parts and engines to Hamble, Hythe, Lymington, Portsmouth and Swanwick. See the <NavLink view="shipping" className="text-sky-700 underline font-semibold">delivery and returns page</NavLink> for full details.
        </p>
      </section>

      <section aria-labelledby="about-pdi" className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
        <h2 id="about-pdi" className="font-sans font-bold text-slate-900 text-lg mb-4 text-center">Our Pre-Delivery Inspection</h2>
        <ol className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-center">
          <li className="p-3 space-y-1"><span className="text-lg font-extrabold text-sky-800 font-mono">01.</span><p className="font-semibold text-slate-900 text-sm">Unboxing and inspection</p><p className="text-xs text-slate-600 leading-snug">Visual check of the engine, brackets, controls and fittings.</p></li>
          <li className="p-3 space-y-1"><span className="text-lg font-extrabold text-sky-800 font-mono">02.</span><p className="font-semibold text-slate-900 text-sm">Wet test run</p><p className="text-xs text-slate-600 leading-snug">Tank test at varying revs to confirm running and cooling flow.</p></li>
          <li className="p-3 space-y-1"><span className="text-lg font-extrabold text-sky-800 font-mono">03.</span><p className="font-semibold text-slate-900 text-sm">Safe preparation for carriage</p><p className="text-xs text-slate-600 leading-snug">Engines are prepared for dry shipping in line with carriage rules.</p></li>
          <li className="p-3 space-y-1"><span className="text-lg font-extrabold text-sky-800 font-mono">04.</span><p className="font-semibold text-slate-900 text-sm">Secure crating</p><p className="text-xs text-slate-600 leading-snug">Packed in a protective frame for courier or pallet delivery.</p></li>
        </ol>
        <p className="text-center mt-5"><NavLink view="shop" className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition">Browse outboard engines for sale &rarr;</NavLink></p>
      </section>
    </div>
  );
}

// =============== SHIPPING VIEW ===============
export function ShippingView({ onNavigate }: NavProp) {
  return (
    <div id="shipping-page" className="max-w-4xl mx-auto py-10 px-4 sm:px-6 space-y-8">
      <div className="text-center space-y-3 mb-8">
        <Truck className="w-12 h-12 text-sky-800 mx-auto" />
        <h1 className="font-sans font-extrabold text-slate-900 text-3xl sm:text-4xl tracking-tight">Delivery Infrastructure & Returns</h1>
        <p className="text-base text-slate-500 max-w-xl mx-auto">
          Outboards represent heavy, high-value mechanical precision. We take shipping seriously.
        </p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-sm text-amber-900 flex items-start gap-3.5 leading-relaxed shadow-sm">
        <Fuel className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold uppercase tracking-wider text-xs">CRITICAL COURIER SUMP SAFETY ADVISORY</p>
          <p className="text-amber-800 text-xs">
            Due to strict UK Carriage of Dangerous Goods regulations, all petrol outboard motors are fully drained of oil during our PDI rigging process prior to shipping. <strong>Do not start the engine or pull the starter cord before filling the crankcase with oil.</strong> Doing so will seize the cylinders instantly. Fill the crankcase with the manufacturer-approved four-stroke oil before first use.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 text-sm font-sans leading-relaxed">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h2 className="font-bold text-slate-900 text-base">Ground Freight Coverage</h2>
          <p className="text-slate-600">We offer three primary UK transport schemes:</p>
          <ul className="space-y-1.5 text-xs text-slate-500 font-mono">
            <li>• UK Mainland Standard (orders over £500) - FREE</li>
            <li>• UK Mainland Standard (orders under £500) - £25.00</li>
            <li>• Scottish Highlands & Islands Courier Surcharge - £125.00</li>
            <li>• Isle of Wight Local Collection (hot testing) - FREE</li>
          </ul>
          <p className="text-slate-600">All shipments are tracked and dispatched via specialized pallet carriers.</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h2 className="font-bold text-slate-900 text-base">Consumer distance selling & returns</h2>
          <p className="text-slate-600">
            Under the UK Consumer Contracts Regulations (Distance Selling), you hold an absolute 14-day cooling-off right for engines purchased online.
          </p>
          <p className="text-slate-600">
            Returned engines must remain in an un-run, dry state (unfilled engine oil, unfused fuel lines) inside original packaging. The buyer carries return shipping liability unless an engine suffers a pre-certified manufacturer defect.
          </p>
        </div>
      </div>
    </div>
  );
}

// =============== PRIVACY POLICY ===============
export function PrivacyView() {
  return (
    <div id="privacy-page" className="max-w-3xl mx-auto py-10 px-4 sm:px-6 prose prose-slate">
      <h1 className="font-sans font-extrabold text-slate-900 text-3xl mb-4">Privacy Framework & GDPR Compliance</h1>
      <p className="text-xs text-slate-400 font-mono mb-6">Last Revised: 2026-09-22 • ICO Registered Operator</p>
      
      <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
        <p>
          At Solent Marine Outboards, we take data custody with absolute seriousness under UK GDPR, the Data Protection Act 2018, and ICO frameworks.
        </p>

        <h2 className="font-bold text-slate-900 text-md mt-6">1. Information Collection</h2>
        <p>
          We capture only necessary, relevant credentials on our portals: name, billing/shipping address coordinates, contact telephone indicators (to communicate dry pallet delivery schedules), and boating parameters. We do not gather or store any underlying bank details on our servers.
        </p>

        <h2 className="font-bold text-slate-900 text-md mt-6">2. Cookies Framework</h2>
        <p>
          We employ cookies exclusively to keep track of engine shopping basket quantities, comparison tray selections, and analytical metrics to optimize our mobile design ratios across Google and Bing index engines.
        </p>

      </div>
    </div>
  );
}

// =============== TERMS & CONDITIONS ===============
export function TermsView() {
  return (
    <div id="terms-page" className="max-w-3xl mx-auto py-10 px-4 sm:px-6 prose prose-slate">
      <h1 className="font-sans font-extrabold text-slate-900 text-3xl mb-4">Terms and Conditions of Supply</h1>
      <p className="text-xs text-slate-400 font-mono mb-6">Current active draft: Official Code Version PO31-7BD</p>

      <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
        <p>
          These binding commercial terms apply to any purchase of outboard engines or marine parts supplied by Solent Marine Outboards.
        </p>

        <h2 className="font-bold text-slate-900 text-sm mt-6">1. Purchasing Limitations & 2-Stroke Guidelines</h2>
        <p>
          Under UK marine legislation, carburetted 2-stroke engines are strictly limited to commercial businesses, rescue fleets, clubs, and regulated racing organizations. Placing an order online for a 2-stroke model constitutes commercial warranty declaration; buyers must verify commercial hull registration in writing.
        </p>

        <h2 className="font-bold text-slate-900 text-sm mt-6">2. Warranty Frameworks</h2>
        <p>
          All petrol outboards are accompanied by their official manufacturer warranties (e.g. Suzuki 6-Years, Yamaha 5-Years, Honda 6-Years), which are strictly valid only under authorized dealer Pre-Delivery Inspections (PDI) and annual servicing schedules at registered boatyards.
        </p>

        <h2 className="font-bold text-slate-900 text-sm mt-6">3. Installation Safety Duty of Care</h2>
        <p>
          Rigging outboards to vessels must comply with maximum transom rating guidelines (found on the hull builder plate). Overpowering a stern transom violates UK CE boating guidelines and invalidates yacht insurances.
        </p>
      </div>
    </div>
  );
}
