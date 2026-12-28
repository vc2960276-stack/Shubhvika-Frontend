
import React from 'react';
import { Link } from 'react-router-dom';
import {
    Ban,
    Printer,
    Phone,
    Mail,
    Clock,
    CheckCircle,
    Package,
    RefreshCw,
    AlertTriangle,
    ShieldCheck,
    ChevronRight,
    FileText,
    ShoppingBag,
} from 'lucide-react';

const sections = [
    { id: 'by-you', title: 'Cancelling an order you placed' },
    { id: 'partial', title: 'Partial cancellation' },
    { id: 'by-us', title: 'Cancellation by Shubhvika' },
    { id: 'payment-pending', title: 'Orders with pending or failed payment' },
    { id: 'refund-timeline', title: 'Refund timeline' },
    { id: 'bulk', title: 'Bulk and institutional orders' },
];

export default function CancellationPolicy() {
    const handlePrint = () => {
        window.print();
    };

    return (
      <main className="min-h-screen bg-[#f7faf7]">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#073d27] text-white py-20 md:py-28">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full border-[40px] border-white" />
            <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full border-[40px] border-white" />
          </div>

          <div className="relative max-w-7xl mx-auto px-5 md:px-8">
            <div className="flex items-center gap-2 text-[#a9ed78] text-sm font-bold uppercase tracking-[3px] mb-5">
              <Ban size={19} />
              Customer Service
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Cancellation <span className="text-[#a9ed78]">Policy</span>
            </h1>

            <p className="mt-6 max-w-3xl text-gray-200 text-base md:text-lg leading-8">
              Understand how to cancel an order before dispatch, when SAMRIDDHI
              ENTERPRISES may cancel an order and how refunds are processed.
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

        {/* MAIN CONTENT */}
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

                {/* CUSTOMER SUPPORT CARD */}
                <div className="mt-7 bg-[#073d27] rounded-xl p-5 text-white">
                  <h3 className="font-bold text-lg mb-2">
                    Need cancellation assistance?
                  </h3>

                  <p className="text-gray-300 text-sm mb-5">
                    Contact our customer support team with your order ID.
                  </p>

                  <a
                    href="tel:+919650300157"
                    className="flex items-center gap-3 text-sm mb-4 hover:text-[#a9ed78]"
                  >
                    <Phone size={17} />
                    +91 8954176451                  </a>

                  <a
                    href="mailto:himaanixtrading@gmail.com"
                    className="flex items-center gap-3 text-sm break-all hover:text-[#a9ed78]"
                  >
                    <Mail size={17} />
                    shubhvikatrading@gmail.com                  </a>

                  <p className="text-xs text-gray-400 mt-4">
                    Monday – Saturday, 9:00 AM – 6:00 PM
                  </p>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-[#a9ed78] font-bold text-sm mt-5 hover:underline"
                  >
                    Contact Us
                    <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
            </aside>

            {/* POLICY CONTENT */}
            <article className="lg:col-span-8">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-10 space-y-12">
                {/* INTRODUCTION */}
                <div className="bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <FileText className="text-[#16834b]" size={23} />

                    <h2 className="font-extrabold text-[#073d27]">
                      Important Information
                    </h2>
                  </div>

                  <p className="text-sm text-gray-700 leading-7">
                    Cancellation requests should be submitted as early as
                    possible. Whether an order can be cancelled depends on its
                    current processing and dispatch status.
                  </p>
                </div>

                {/* SECTION 01 */}
                <section id="by-you" className="scroll-mt-28">
                  <SectionHeading
                    number="01"
                    title="Cancelling an order you placed"
                  />

                  <p>
                    You can request cancellation of a paid order until the order
                    has been dispatched by Shubhvika.
                  </p>

                  <p>
                    Once the consignment has been handed over to the courier or
                    transport partner, it may no longer be possible to cancel or
                    recall the shipment.
                  </p>

                  <div className="mt-6 space-y-5">
                    <CancellationStep
                      number="01"
                      title="Contact our support team"
                      description="Call +91 8954176451 or email himaanixtrading@gmail.com with your order ID and the mobile number used during checkout."
                    />

                    <CancellationStep
                      number="02"
                      title="Order status verification"
                      description="Our team will check whether your order is still eligible for cancellation."
                    />

                    <CancellationStep
                      number="03"
                      title="Cancellation confirmation"
                      description="We will communicate the cancellation decision and applicable refund details."
                    />

                    <CancellationStep
                      number="04"
                      title="Refund processing"
                      description="Approved refunds will be initiated according to the refund timeline described in this policy."
                    />
                  </div>

                  <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <AlertTriangle size={21} className="text-amber-600" />

                      <h3 className="font-bold text-amber-900">
                        Already Dispatched?
                      </h3>
                    </div>

                    <p className="text-sm text-amber-900 leading-7">
                      If your order has already been dispatched, you may not be
                      able to cancel it in transit. Please contact customer
                      support for guidance. Any refused or returned delivery
                      will be handled under our Shipping Policy and Return &
                      Refund Policy.
                    </p>

                    <Link
                      to="/shipping-policy"
                      className="inline-flex items-center gap-2 mt-3 text-amber-900 font-bold text-sm hover:underline"
                    >
                      View Shipping Policy
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                </section>

                {/* SECTION 02 */}
                <section id="partial" className="scroll-mt-28">
                  <SectionHeading number="02" title="Partial cancellation" />

                  <p>
                    Where an order contains multiple products, you may request
                    cancellation of individual items before the order is
                    dispatched.
                  </p>

                  <ul>
                    <li>
                      The cancellation request must identify the specific
                      products and quantities.
                    </li>

                    <li>
                      Approved refunds for cancelled items will be processed
                      according to the refund procedure.
                    </li>

                    <li>
                      Delivery charges may be recalculated if the remaining
                      items change the shipment's applicable weight or delivery
                      category.
                    </li>
                  </ul>

                  <p>
                    Partial cancellation is subject to order status and product
                    availability.
                  </p>
                </section>

                {/* SECTION 03 */}
                <section id="by-us" className="scroll-mt-28">
                  <SectionHeading
                    number="03"
                    title="Cancellation by Shubhvika"
                  />

                  <p>
                    We may cancel an order, fully or partially, where
                    circumstances reasonably require cancellation, including:
                  </p>

                  <div className="space-y-4 mt-6">
                    <ReasonCard
                      title="Product unavailable"
                      description="The product is out of stock or the available batch does not meet applicable quality requirements."
                    />

                    <ReasonCard
                      title="Delivery restrictions"
                      description="The product cannot lawfully be sold or shipped to the specified delivery location."
                    />

                    <ReasonCard
                      title="Pricing or listing errors"
                      description="A genuine pricing, product description or listing error affects the order."
                    />

                    <ReasonCard
                      title="Address verification"
                      description="The delivery address or contact details cannot reasonably be verified."
                    />

                    <ReasonCard
                      title="Fraud or misuse"
                      description="There are reasonable grounds to suspect fraudulent activity, misuse or an unlawful purchase purpose."
                    />
                  </div>

                  <p className="mt-5">
                    If we cancel an order or any individual item, we will
                    communicate the cancellation and initiate the applicable
                    refund for the cancelled portion.
                  </p>
                </section>

                {/* SECTION 04 */}
                <section id="payment-pending" className="scroll-mt-28">
                  <SectionHeading
                    number="04"
                    title="Orders with pending or failed payment"
                  />

                  <p>
                    An order is treated as confirmed according to the payment
                    status and order confirmation process used on our website.
                  </p>

                  <div className="mt-5 grid sm:grid-cols-2 gap-4">
                    <div className="border border-gray-200 rounded-xl p-5">
                      <Clock size={25} className="text-amber-500 mb-3" />

                      <h3 className="font-bold text-gray-900 mb-2">
                        Pending Payment
                      </h3>

                      <p className="text-sm text-gray-600 leading-7">
                        If payment remains pending, the order may not be
                        confirmed until payment verification is complete.
                      </p>
                    </div>

                    <div className="border border-gray-200 rounded-xl p-5">
                      <AlertTriangle size={25} className="text-red-500 mb-3" />

                      <h3 className="font-bold text-gray-900 mb-2">
                        Failed Payment
                      </h3>

                      <p className="text-sm text-gray-600 leading-7">
                        If a payment fails, check the transaction status with
                        your bank or payment provider before attempting another
                        payment.
                      </p>
                    </div>
                  </div>

                  <p className="mt-5">
                    If an amount has been debited despite a failed transaction,
                    the reversal will be subject to the bank or payment
                    provider's processing procedures.
                  </p>

                  <p>
                    Please share the transaction reference with our support team
                    if the amount is not reversed within the applicable period.
                  </p>
                </section>

                {/* SECTION 05 */}
                <section id="refund-timeline" className="scroll-mt-28">
                  <SectionHeading number="05" title="Refund timeline" />

                  <p>
                    Once a cancellation is approved, we will initiate the
                    applicable refund through the original payment method,
                    wherever supported.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4 my-6">
                    <div className="bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                      <RefreshCw size={25} className="text-[#16834b] mb-3" />

                      <h3 className="text-2xl font-extrabold text-[#073d27]">
                        2 Working Days
                      </h3>

                      <p className="text-sm text-gray-600 mt-2">
                        Target timeline to initiate an approved cancellation
                        refund.
                      </p>
                    </div>

                    <div className="bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                      <Clock size={25} className="text-[#16834b] mb-3" />

                      <h3 className="text-2xl font-extrabold text-[#073d27]">
                        7–10 Working Days
                      </h3>

                      <p className="text-sm text-gray-600 mt-2">
                        Estimated time for the refund to reflect, depending on
                        the bank or payment provider.
                      </p>
                    </div>
                  </div>

                  <ul>
                    <li>
                      Refunds are normally returned to the original payment
                      source.
                    </li>

                    <li>
                      Refunds to a different bank account or in cash are not
                      normally supported.
                    </li>

                    <li>
                      Actual credit time depends on the bank or payment service
                      provider.
                    </li>

                    <li>
                      Customers should retain the order ID and payment reference
                      for follow-up.
                    </li>
                  </ul>

                  <p>
                    If a refund has not been received within the expected
                    period, contact our customer support team.
                  </p>
                </section>

                {/* SECTION 06 */}
                <section id="bulk" className="scroll-mt-28">
                  <SectionHeading
                    number="06"
                    title="Bulk and institutional orders"
                  />

                  <p>
                    Bulk, quotation-based and institutional orders may involve
                    customised pricing, special packaging, reserved inventory or
                    products prepared specifically for the customer.
                  </p>

                  <p>
                    Cancellation of such orders will be handled according to the
                    accepted quotation, written order confirmation and any
                    separate agreement between the customer and SAMRIDDHI
                    ENTERPRISES.
                  </p>

                  <p>
                    Customers placing bulk or institutional orders should
                    contact our team before requesting cancellation.
                  </p>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 mt-3 text-[#16834b] font-bold text-sm hover:underline"
                  >
                    Contact Our Team
                    <ChevronRight size={16} />
                  </Link>
                </section>

                {/* CONTACT SECTION */}
                <section className="border-t border-gray-200 pt-8">
                  <h2 className="text-2xl font-extrabold text-[#073d27] mb-4">
                    Cancellation Support
                  </h2>

                  <p className="text-gray-600 leading-7">
                    To request cancellation or check a refund, contact SAMRIDDHI
                    ENTERPRISES using the details below. Please include your
                    order ID and registered mobile number.
                  </p>

                  <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-6">
                    <h3 className="text-xl font-extrabold text-[#073d27] mb-5">
                      Shubhvika
                    </h3>

                    <div className="space-y-5">
                      <ContactDetail
                        label="Customer Support Phone"
                        value="+91 8954176451"
                        icon={<Phone size={19} />}
                        href="tel:+919650300157"
                      />

                      <ContactDetail
                        label="Email"
                        value="himaanixtrading@gmail.com"
                        icon={<Mail size={19} />}
                        href="mailto:himaanixtrading@gmail.com"
                      />

                      <ContactDetail
                        label="Support Hours"
                        value="Monday – Saturday, 9:00 AM – 6:00 PM"
                        icon={<Clock size={19} />}
                      />
                    </div>

                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 mt-6 bg-[#073d27] text-white px-5 py-3 rounded-lg text-sm font-bold hover:bg-[#16834b] transition"
                    >
                      Contact Support
                      <ChevronRight size={17} />
                    </Link>
                  </div>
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
                      to="/return-refund-policy"
                      label="Return & Refund Policy"
                    />

                    <PolicyLink
                      to="/grievance-redressal"
                      label="Grievance Redressal"
                    />

                    <PolicyLink to="/faqs" label="FAQs" />
                  </div>
                </section>

                {/* FINAL CARD */}
                <div className="bg-[#073d27] text-white rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <ShieldCheck className="text-[#a9ed78]" size={26} />

                    <h3 className="text-lg font-bold">
                      Customer Satisfaction Matters
                    </h3>
                  </div>

                  <p className="text-gray-300 text-sm leading-7">
                    Shubhvika aims to make order cancellation and
                    refund communication clear and convenient for customers.
                    Please contact our support team whenever you need
                    assistance.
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

function SectionHeading({ number, title }) {
    return (
        <div className="flex items-start gap-4 mb-5">

            <span className="shrink-0 w-12 h-12 rounded-xl bg-[#e8f5e9] text-[#16834b] flex items-center justify-center font-extrabold">
                {number}
            </span>

            <h2 className="text-xl md:text-2xl font-extrabold text-[#073d27] leading-snug pt-2">
                {title}
            </h2>

        </div>
    );
}

function CancellationStep({ number, title, description }) {
    return (
        <div className="flex items-start gap-4">

            <div className="w-11 h-11 rounded-full bg-[#e8f5e9] text-[#16834b] flex items-center justify-center font-extrabold shrink-0">
                {number}
            </div>

            <div className="pt-1">
                <h3 className="font-bold text-gray-900 mb-1">
                    {title}
                </h3>

                <p className="text-sm text-gray-600 leading-7">
                    {description}
                </p>
            </div>

        </div>
    );
}

function ReasonCard({ title, description }) {
    return (
        <div className="flex items-start gap-4 p-4 border border-gray-200 rounded-xl">

            <div className="w-10 h-10 rounded-lg bg-[#e8f5e9] text-[#16834b] flex items-center justify-center shrink-0">
                <CheckCircle size={20} />
            </div>

            <div>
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

function ContactDetail({ label, value, icon, href }) {
    return (
        <div className="flex items-start gap-4">

            <div className="w-10 h-10 rounded-lg bg-white text-[#16834b] flex items-center justify-center shrink-0">
                {icon}
            </div>

            <div className="min-w-0">

                <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
                    {label}
                </p>

                {href ? (
                    <a
                        href={href}
                        className="text-gray-800 font-semibold text-sm break-all hover:text-[#16834b]"
                    >
                        {value}
                    </a>
                ) : (
                    <p className="text-gray-800 font-semibold text-sm leading-6">
                        {value}
                    </p>
                )}

            </div>

        </div>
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
