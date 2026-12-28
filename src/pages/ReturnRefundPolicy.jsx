
import React from 'react';
import { Link } from 'react-router-dom';
import {
    Printer,
    Phone,
    Mail,
    ShieldCheck,
    Package,
    Sprout,
    Wrench,
    Camera,
    Clock,
    RefreshCw,
    AlertTriangle,
    CheckCircle,
    FileText,
    ChevronRight,
    IndianRupee,
    ClipboardList,
    Truck,
    MessageCircle,
} from 'lucide-react';

const sections = [
    { id: 'overview', title: 'Our approach' },
    { id: 'seeds', title: 'Seeds, traps and repellents' },
    { id: 'machinery', title: 'Farm machinery and equipment' },
    { id: 'eligible-claims', title: 'Eligible claims' },
    { id: 'how-to-claim', title: 'How to raise a claim' },
    { id: 'refunds', title: 'Refund method and timeline' },
    { id: 'disputes', title: 'If you disagree with a decision' },
];

const claimRows = [
    {
        issue: 'Damaged on arrival',
        evidence: 'Photos of the outer box, damaged product or part, and shipping label. Do not use the product.',
        resolution: 'Replacement or refund if replacement stock is unavailable.',
    },
    {
        issue: 'Wrong product, variety, pack size or quantity',
        evidence: 'Photo of the product label and invoice or packing slip.',
        resolution: 'Correct item dispatched or refund of the affected item.',
    },
    {
        issue: 'Seeds expired or near expiry on arrival',
        evidence: 'Photo of the lot number and expiry date on the packet.',
        resolution: 'Replacement from a fresh lot or refund.',
    },
    {
        issue: 'Equipment defective out of the box',
        evidence: 'Photo or short video of the fault, model label and invoice.',
        resolution: 'Replacement, applicable warranty repair or refund.',
    },
    {
        issue: 'Missing items or parts',
        evidence: 'Photo of everything received alongside the packing slip.',
        resolution: 'Missing item dispatched or refund.',
    },
];

export default function ReturnRefundPolicy() {
    const handlePrint = () => window.print();

    return (
      <main className="min-h-screen bg-[#f7faf7]">
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#073d27] text-white py-20 md:py-28">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full border-[40px] border-white" />
            <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full border-[40px] border-white" />
          </div>

          <div className="relative max-w-7xl mx-auto px-5 md:px-8">
            <div className="flex items-center gap-2 text-[#a9ed78] text-sm font-bold uppercase tracking-[3px] mb-5">
              <RefreshCw size={19} />
              Customer Service
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Return & <span className="text-[#a9ed78]">Refund Policy</span>
            </h1>

            <p className="mt-6 max-w-3xl text-gray-200 text-base md:text-lg leading-8">
              Opened seed packets cannot be returned and machinery must be
              unused. However, products received damaged, incorrect, short,
              defective or expired are eligible for replacement or refund,
              subject to verification.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm">
                Last updated: 2 November 2026
              </span>

              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-2 bg-[#a9ed78] text-[#073d27] px-5 py-3 rounded-lg font-bold hover:bg-white transition"
              >
                <Printer size={18} />
                Print / Save as PDF
              </button>
            </div>
          </div>
        </section>

        {/* CONTENT */}
        <section className="max-w-7xl mx-auto px-5 md:px-8 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* SIDEBAR */}
            <aside className="lg:col-span-4">
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm lg:sticky lg:top-24">
                <h2 className="text-lg font-extrabold text-[#073d27] mb-5">
                  On this page
                </h2>

                <nav className="space-y-1">
                  {sections.map((section, index) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="flex items-start gap-3 p-3 rounded-lg text-sm text-gray-600 hover:text-[#16834b] hover:bg-green-50 transition"
                    >
                      <span className="font-bold text-[#16834b] min-w-6">
                        {String(index + 1).padStart(2, "0")}.
                      </span>
                      <span>{section.title}</span>
                    </a>
                  ))}
                </nav>

                {/* SUPPORT CARD */}
                <div className="mt-7 bg-[#073d27] rounded-xl p-5 text-white">
                  <h3 className="font-bold text-lg mb-2">
                    Questions about a return?
                  </h3>

                  <p className="text-gray-300 text-sm mb-5">
                    Contact our customer support team for assistance with
                    returns and refunds.
                  </p>

                  <a
                    href="tel:+919650300157"
                    className="flex items-center gap-3 text-sm mb-4 hover:text-[#a9ed78]"
                  >
                    <Phone size={17} />
                    +91 8954176451                  </a>

                  <a
                    href="mailto:himaanixtrading@gmail.com?subject=Return%20or%20Refund%20Request"
                    className="flex items-center gap-3 text-sm break-all hover:text-[#a9ed78]"
                  >
                    <Mail size={17} />
                    shubhvikatrading@gmail.com                  </a>

                  <p className="text-xs text-gray-400 mt-4">
                    Monday – Saturday, 9:00 AM – 6:00 PM
                  </p>

                  <Link
                    to="/grievance-redressal"
                    className="inline-flex items-center gap-2 text-[#a9ed78] font-bold text-sm mt-5 hover:underline"
                  >
                    Grievance Redressal
                    <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
            </aside>

            {/* MAIN POLICY */}
            <article className="lg:col-span-8">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-10 space-y-12">
                {/* 01 OVERVIEW */}
                <section id="overview" className="scroll-mt-28">
                  <SectionHeading
                    number="01"
                    title="Our approach"
                    icon={<ShieldCheck size={22} />}
                  />

                  <div className="bg-[#f2f8f2] border border-green-100 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <CheckCircle size={23} className="text-[#16834b]" />
                      <h3 className="font-bold text-[#073d27]">
                        Our Customer Commitment
                      </h3>
                    </div>

                    <p className="text-gray-700 leading-7">
                      If a product reaches you damaged, incorrect, short,
                      defective or expired on arrival, you may request a
                      replacement or refund, subject to verification and the
                      applicable terms of this policy.
                    </p>
                  </div>

                  <p className="mt-5">
                    Seeds are living and perishable products. Once a seed packet
                    has been opened, punctured or tampered with, its original
                    sealed condition cannot be verified. Therefore, opened seed
                    packets cannot be returned for a change of mind.
                  </p>

                  <p className="mt-4">
                    Farm machinery and equipment may be eligible for return when
                    unused, complete and in their original packaging, subject to
                    the conditions below.
                  </p>

                  <div className="grid sm:grid-cols-3 gap-3 mt-6">
                    <SummaryCard
                      icon={<Clock size={21} />}
                      title="Claim window"
                      value="7 days"
                      description="From delivery"
                    />

                    <SummaryCard
                      icon={<Camera size={21} />}
                      title="Evidence"
                      value="Photos"
                      description="Supporting proof"
                    />

                    <SummaryCard
                      icon={<IndianRupee size={21} />}
                      title="Refund"
                      value="7–10 days"
                      description="Working days, normally"
                    />
                  </div>

                  <p className="mt-5 text-sm text-gray-500">
                    The above periods reflect the policy timelines. Actual
                    processing may depend on verification, collection
                    arrangements and payment-provider or bank processing.
                  </p>
                </section>

                {/* 02 SEEDS */}
                <section id="seeds" className="scroll-mt-28">
                  <SectionHeading
                    number="02"
                    title="Seeds, traps and repellents"
                    icon={<Sprout size={22} />}
                  />

                  <div className="space-y-4">
                    <PolicyPoint
                      title="Opened seed packets"
                      description="Seed packets whose seal has been opened, punctured or tampered with cannot be returned for a change of mind."
                      type="warning"
                    />

                    <PolicyPoint
                      title="Sealed seed packets"
                      description="Sealed seed packets may be eligible for cancellation only while the order remains cancellable under our Cancellation Policy."
                    />

                    <PolicyPoint
                      title="Traps, lures and repellents"
                      description="These products may be returned only when sealed and unused. Opened lures and sticky sheets cannot be returned for a change of mind."
                    />

                    <PolicyPoint
                      title="Crop or seasonal suitability"
                      description="Products purchased for one crop or season but later found unsuitable for another are not eligible for a change-of-mind return. Please check the crop, variety and season details before ordering."
                    />

                    <PolicyPoint
                      title="Germination complaints"
                      description="For seed germination complaints, retain the packet, lot number and purchase invoice. Report the issue within the applicable claim window and provide photographs and relevant sowing details."
                    />
                  </div>

                  <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <AlertTriangle size={21} className="text-amber-600" />
                      <h3 className="font-bold text-amber-900">
                        Important for seed claims
                      </h3>
                    </div>

                    <p className="text-sm text-amber-900 leading-7">
                      Keep the original packet and lot information. Germination
                      and quality complaints may require examination under
                      applicable seed laws and procedures.
                    </p>
                  </div>

                  <div className="mt-5">
                    <InlinePolicyLink
                      to="/cancellation-policy"
                      label="Read Cancellation Policy"
                    />
                  </div>
                </section>

                {/* 03 MACHINERY */}
                <section id="machinery" className="scroll-mt-28">
                  <SectionHeading
                    number="03"
                    title="Farm machinery and equipment"
                    icon={<Wrench size={22} />}
                  />

                  <p>
                    Eligible machinery and equipment may be returned within 7
                    days of delivery when all applicable conditions are met.
                  </p>

                  <div className="space-y-4 mt-6">
                    <PolicyPoint
                      title="Unused condition"
                      description="Equipment must be unused and returned with all accessories, manuals, warranty cards and original packaging."
                    />

                    <PolicyPoint
                      title="Change-of-mind returns"
                      description="Return shipping charges for eligible change-of-mind returns may be charged to the customer."
                    />

                    <PolicyPoint
                      title="Fuelled, filled or used equipment"
                      description="Equipment that has been fuelled, filled, assembled beyond reasonable inspection or used in the field cannot be returned as unused. Manufacturing defects may instead be handled under the applicable manufacturer's warranty."
                    />

                    <PolicyPoint
                      title="Cut or fitted products"
                      description="Tarpaulins, mulch films and nets that have been cut or fitted cannot be returned for a change of mind."
                    />

                    <PolicyPoint
                      title="Damage after delivery"
                      description="Products damaged after delivery due to improper storage, weather exposure or handling are not eligible for a return under this policy."
                      type="warning"
                    />
                  </div>

                  <div className="mt-6 border border-gray-200 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <Wrench size={21} className="text-[#16834b]" />
                      <h3 className="font-bold text-[#073d27]">
                        Manufacturer Warranty
                      </h3>
                    </div>

                    <p className="text-sm text-gray-600 leading-7">
                      Manufacturing defects identified after use may be handled
                      under the manufacturer's warranty, where applicable.
                      Contact our support team for assistance with the relevant
                      service network and warranty process.
                    </p>
                  </div>
                </section>

                {/* 04 ELIGIBLE CLAIMS */}
                <section id="eligible-claims" className="scroll-mt-28">
                  <SectionHeading
                    number="04"
                    title="Eligible claims"
                    icon={<ClipboardList size={22} />}
                  />

                  <p className="mb-6">
                    The following table explains common claim types, the
                    evidence required and the possible resolution.
                  </p>

                  <div className="overflow-x-auto rounded-xl border border-gray-200">
                    <table className="w-full min-w-[650px] text-left text-sm">
                      <thead className="bg-[#073d27] text-white">
                        <tr>
                          <th className="p-4 font-bold">Issue</th>
                          <th className="p-4 font-bold">What we need</th>
                          <th className="p-4 font-bold">Resolution</th>
                        </tr>
                      </thead>

                      <tbody>
                        {claimRows.map((row, index) => (
                          <tr
                            key={row.issue}
                            className={
                              index % 2 === 0 ? "bg-white" : "bg-[#f7faf7]"
                            }
                          >
                            <td className="p-4 font-bold text-[#073d27] align-top">
                              {row.issue}
                            </td>

                            <td className="p-4 text-gray-600 leading-6 align-top">
                              {row.evidence}
                            </td>

                            <td className="p-4 text-gray-600 leading-6 align-top">
                              {row.resolution}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <Package size={21} className="text-[#16834b]" />
                      <h3 className="font-bold text-[#073d27]">
                        Keep the product safe
                      </h3>
                    </div>

                    <p className="text-sm text-gray-600 leading-7">
                      Where a replacement or return pickup is approved, please
                      retain the affected product and its original packaging in
                      a safe condition until collection, and do not use a
                      damaged or incorrect item.
                    </p>
                  </div>
                </section>

                {/* 05 HOW TO CLAIM */}
                <section id="how-to-claim" className="scroll-mt-28">
                  <SectionHeading
                    number="05"
                    title="How to raise a claim"
                    icon={<MessageCircle size={22} />}
                  />

                  <p>
                    Raise your claim within 7 days of delivery using the
                    following process:
                  </p>

                  <div className="space-y-4 mt-6">
                    <StepItem
                      number="01"
                      title="Contact our support team"
                      description="Email himaanixtrading@gmail.com or call +91 8954176451, Monday to Saturday, 9:00 AM to 6:00 PM. Provide your order ID."
                    />

                    <StepItem
                      number="02"
                      title="Share supporting evidence"
                      description="Attach clear photographs of the product, packaging, shipping label, invoice and relevant batch or model details. For equipment faults, a short video may help."
                    />

                    <StepItem
                      number="03"
                      title="Claim acknowledgement and review"
                      description="We aim to acknowledge claims within 48 hours. Our team may request additional information or photographs to assess the claim."
                    />

                    <StepItem
                      number="04"
                      title="Pickup and resolution"
                      description="After approval, we will coordinate collection where required and arrange a replacement or initiate the applicable refund."
                    />
                  </div>

                  <div className="mt-6 bg-[#073d27] text-white rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Mail size={22} className="text-[#a9ed78]" />
                      <h3 className="font-bold text-lg">
                        Submit a Return / Refund Request
                      </h3>
                    </div>

                    <p className="text-gray-300 text-sm leading-7 mb-5">
                      Include your order ID, registered mobile number, issue
                      description and supporting photographs.
                    </p>

                    <a
                      href="mailto:himaanixtrading@gmail.com?subject=Return%20or%20Refund%20Request"
                      className="inline-flex items-center gap-2 bg-[#a9ed78] text-[#073d27] px-5 py-3 rounded-lg font-bold hover:bg-white transition"
                    >
                      <Mail size={18} />
                      Email Customer Support
                    </a>
                  </div>
                </section>

                {/* 06 REFUNDS */}
                <section id="refunds" className="scroll-mt-28">
                  <SectionHeading
                    number="06"
                    title="Refund method and timeline"
                    icon={<IndianRupee size={22} />}
                  />

                  <div className="space-y-4">
                    <PolicyPoint
                      title="Original payment method"
                      description="Refunds are intended to be processed through the original payment method, subject to payment-provider support and applicable payment rules. Refunds to another account or in cash are not offered under the supplied policy."
                    />

                    <PolicyPoint
                      title="Refund initiation"
                      description="Approved refunds are intended to be initiated within 2 working days after approval."
                    />

                    <PolicyPoint
                      title="Expected credit timeline"
                      description="Refunds are normally expected to reach the customer within 7–10 working days, depending on the payment provider and bank."
                    />

                    <PolicyPoint
                      title="Refund amount"
                      description="For an affected item, the refund may cover its product value and applicable GST. Delivery charges may also be refunded where the entire order is affected or the issue is attributable to us."
                    />

                    <PolicyPoint
                      title="Delayed refunds"
                      description="If an approved refund has not arrived within the expected period, contact our support team with the order ID and available payment transaction reference."
                    />
                  </div>

                  <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <Clock size={21} className="text-[#16834b]" />
                      <h3 className="font-bold text-[#073d27]">
                        Refund timeline at a glance
                      </h3>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 mt-4">
                      <div className="bg-white rounded-lg p-4">
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-wide">
                          Refund initiation
                        </p>
                        <p className="text-2xl font-extrabold text-[#16834b] mt-1">
                          2 working days
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          After approval
                        </p>
                      </div>

                      <div className="bg-white rounded-lg p-4">
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-wide">
                          Expected credit
                        </p>
                        <p className="text-2xl font-extrabold text-[#16834b] mt-1">
                          7–10 working days
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Normally, depending on bank
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-gray-500 mt-5 leading-6">
                    These are policy estimates, not guaranteed bank-processing
                    times. Confirm the actual refund method and timelines with
                    your payment gateway before publishing this policy.
                  </p>
                </section>

                {/* 07 DISPUTES */}
                <section id="disputes" className="scroll-mt-28">
                  <SectionHeading
                    number="07"
                    title="If you disagree with a decision"
                    icon={<ShieldCheck size={22} />}
                  />

                  <p>
                    If you are dissatisfied with the outcome of a return or
                    refund claim, you may escalate the matter through our
                    Grievance Redressal process.
                  </p>

                  <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-6">
                    <h3 className="font-bold text-[#073d27] text-lg mb-3">
                      Contact the Grievance Officer
                    </h3>

                    <p className="text-sm text-gray-600 leading-7 mb-5">
                      Share your order ID, earlier complaint reference, details
                      of the decision and the resolution you are seeking.
                    </p>

                    <Link
                      to="/grievance-redressal"
                      className="inline-flex items-center gap-2 bg-[#16834b] text-white px-5 py-3 rounded-lg font-bold hover:bg-[#073d27] transition"
                    >
                      View Grievance Redressal Policy
                      <ChevronRight size={17} />
                    </Link>
                  </div>

                  <p className="mt-5">
                    Nothing in this policy limits or removes consumer rights
                    available under the Consumer Protection Act, 2019 and other
                    applicable Indian laws.
                  </p>
                </section>

                {/* RELATED POLICIES */}
                <section className="border-t border-gray-200 pt-8">
                  <h3 className="text-xl font-extrabold text-[#073d27] mb-5">
                    Related Policies
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <PolicyLink to="/privacy" label="Privacy Policy" />
                    <PolicyLink to="/terms" label="Terms & Conditions" />
                    <PolicyLink to="/shipping-policy" label="Shipping Policy" />
                    <PolicyLink
                      to="/cancellation-policy"
                      label="Cancellation Policy"
                    />
                    <PolicyLink
                      to="/grievance-redressal"
                      label="Grievance Redressal"
                    />
                    <PolicyLink to="/disclaimer" label="Disclaimer" />
                    <PolicyLink to="/seller-policy" label="Seller Policy" />
                  </div>
                </section>

                {/* FINAL NOTE */}
                <div className="bg-[#073d27] text-white rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <ShieldCheck size={25} className="text-[#a9ed78]" />
                    <h3 className="font-extrabold text-lg">
                      Our Commitment to Customers
                    </h3>
                  </div>

                  <p className="text-gray-300 text-sm leading-7">
                    Shubhvika aims to handle genuine product
                    complaints fairly and transparently. Our team will review
                    the information provided and communicate the applicable
                    resolution to the customer.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>
    );
}

// ================= REUSABLE COMPONENTS =================

function SectionHeading({ number, title, icon }) {
    return (
        <div className="flex items-start gap-4 mb-5">
            <span className="shrink-0 w-12 h-12 rounded-xl bg-[#e8f5e9] text-[#16834b] flex items-center justify-center">
                {icon}
            </span>

            <div>
                <p className="text-xs font-extrabold tracking-widest text-[#16834b] mb-1">
                    SECTION {number}
                </p>

                <h2 className="text-xl md:text-2xl font-extrabold text-[#073d27] leading-snug">
                    {title}
                </h2>
            </div>
        </div>
    );
}

function SummaryCard({ icon, title, value, description }) {
    return (
        <div className="border border-gray-200 rounded-xl p-4">
            <div className="text-[#16834b] mb-3">{icon}</div>
            <p className="text-xs text-gray-500 font-semibold">{title}</p>
            <p className="text-xl font-extrabold text-[#073d27] mt-1">{value}</p>
            <p className="text-xs text-gray-500 mt-1">{description}</p>
        </div>
    );
}

function PolicyPoint({ title, description, type = 'normal' }) {
    const isWarning = type === 'warning';

    return (
        <div className={`flex items-start gap-3 p-4 rounded-xl border ${isWarning
                ? 'bg-amber-50 border-amber-100'
                : 'bg-[#f7faf7] border-gray-100'
            }`}>
            {isWarning ? (
                <AlertTriangle size={20} className="text-amber-600 mt-0.5 shrink-0" />
            ) : (
                <CheckCircle size={20} className="text-[#16834b] mt-0.5 shrink-0" />
            )}

            <div>
                <h3 className={`font-bold mb-1 ${isWarning ? 'text-amber-900' : 'text-[#073d27]'
                    }`}>
                    {title}
                </h3>

                <p className="text-sm text-gray-600 leading-7">
                    {description}
                </p>
            </div>
        </div>
    );
}

function StepItem({ number, title, description }) {
    return (
        <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#e8f5e9] text-[#16834b] flex items-center justify-center font-extrabold shrink-0">
                {number}
            </div>

            <div className="pt-1">
                <h3 className="font-bold text-[#073d27] mb-1">
                    {title}
                </h3>

                <p className="text-sm text-gray-600 leading-7">
                    {description}
                </p>
            </div>
        </div>
    );
}

function InlinePolicyLink({ to, label }) {
    return (
        <Link
            to={to}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#e8f5e9] text-[#16834b] text-sm font-bold hover:bg-[#d4edda] transition"
        >
            {label}
            <ChevronRight size={15} />
        </Link>
    );
}

function PolicyLink({ to, label }) {
    return (
        <Link
            to={to}
            className="flex items-center justify-between gap-3 border border-gray-200 rounded-lg p-4 text-sm font-bold text-gray-700 hover:border-[#16834b] hover:text-[#16834b] hover:bg-green-50 transition"
        >
            {label}
            <ChevronRight size={17} />
        </Link>
    );
}
