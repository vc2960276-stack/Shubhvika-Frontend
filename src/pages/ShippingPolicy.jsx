
import React from 'react';
import { Link } from 'react-router-dom';
import {
    Truck,
    Printer,
    MapPin,
    Package,
    Clock,
    IndianRupee,
    ShieldCheck,
    Mail,
    Phone,
    AlertTriangle,
    ChevronRight,
    CheckCircle,
    ClipboardCheck,
} from 'lucide-react';

const sections = [
    { id: 'coverage', title: 'Where we deliver' },
    { id: 'dispatch', title: 'Dispatch and delivery time' },
    { id: 'charges', title: 'Delivery charges' },
    { id: 'packaging', title: 'How orders are packed' },
    { id: 'restricted', title: 'Restricted and non-serviceable areas' },
    { id: 'receiving', title: 'Receiving your order' },
    { id: 'failed-delivery', title: 'Failed or returned deliveries' },
    { id: 'contact', title: 'Delivery queries' },
];

export default function ShippingPolicy() {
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
              <Truck size={19} />
              Customer Service
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Shipping & <span className="text-[#a9ed78]">Delivery Policy</span>
            </h1>

            <p className="mt-6 max-w-3xl text-gray-200 text-base md:text-lg leading-8">
              Where we deliver, how long dispatch takes, what delivery costs,
              how agricultural products are packed and what to check when your
              order arrives.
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

                {/* SUPPORT CARD */}
                <div className="mt-7 bg-[#073d27] rounded-xl p-5 text-white">
                  <h3 className="font-bold text-lg mb-2">
                    Questions about delivery?
                  </h3>

                  <p className="text-gray-300 text-sm mb-5">
                    Our customer support team can help with shipment and
                    delivery queries.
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
                    to="/grievance-redressal"
                    className="inline-flex items-center gap-2 text-[#a9ed78] font-bold text-sm mt-5 hover:underline"
                  >
                    Grievance Redressal
                    <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
            </aside>

            {/* POLICY CONTENT */}
            <article className="lg:col-span-8">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-10 space-y-12">
                {/* SECTION 01 */}
                <section id="coverage" className="scroll-mt-28">
                  <SectionHeading number="01" title="Where we deliver" />

                  <p>
                    Shubhvika delivers products to serviceable PIN
                    codes across India through available courier and transport
                    partners.
                  </p>

                  <p>
                    Delivery serviceability for your PIN code is confirmed
                    during the order placement process.
                  </p>

                  <p>
                    You can check the delivery availability of your PIN code on
                    the applicable product or checkout page, wherever this
                    facility is available.
                  </p>

                  <div className="mt-5 bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <MapPin size={22} className="text-[#16834b]" />

                      <h3 className="font-bold text-[#073d27]">
                        Delivery Availability
                      </h3>
                    </div>

                    <p className="text-sm text-gray-600 leading-7">
                      Actual delivery availability depends on your PIN code,
                      product type, shipment weight and the service coverage of
                      our logistics partners.
                    </p>
                  </div>
                </section>

                {/* SECTION 02 */}
                <section id="dispatch" className="scroll-mt-28">
                  <SectionHeading
                    number="02"
                    title="Dispatch and delivery time"
                  />

                  <p>
                    Orders are processed after successful payment confirmation
                    or confirmation through another approved payment
                    arrangement.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4 my-6">
                    <div className="rounded-xl bg-[#f2f8f2] border border-green-100 p-5">
                      <Clock size={26} className="text-[#16834b] mb-3" />

                      <h3 className="font-extrabold text-2xl text-[#073d27]">
                        2–4 Working Days
                      </h3>

                      <p className="text-sm text-gray-600 mt-2">
                        Typical dispatch time after payment confirmation,
                        excluding Sundays and public holidays.
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#f2f8f2] border border-green-100 p-5">
                      <Truck size={26} className="text-[#16834b] mb-3" />

                      <h3 className="font-extrabold text-xl text-[#073d27]">
                        Transit Time
                      </h3>

                      <p className="text-sm text-gray-600 mt-2">
                        Depends on destination, shipment size and the selected
                        transport partner.
                      </p>
                    </div>
                  </div>

                  <ul>
                    <li>
                      Orders are typically dispatched within 2–4 working days
                      after payment confirmation.
                    </li>

                    <li>
                      Transit time depends on the destination and carrier.
                    </li>

                    <li>
                      Bulky consignments such as sprayers, tarpaulins and
                      machinery may move by surface transport and take longer.
                    </li>

                    <li>
                      Delivery to distant or remote locations may require
                      additional time.
                    </li>

                    <li>
                      Once dispatched, available courier and consignment details
                      will be shared through order updates, SMS or email.
                    </li>
                  </ul>

                  <p>
                    Delivery dates are estimates and are not guaranteed. Actual
                    delivery may be affected by circumstances outside our
                    reasonable control.
                  </p>
                </section>

                {/* SECTION 03 */}
                <section id="charges" className="scroll-mt-28">
                  <SectionHeading number="03" title="Delivery charges" />

                  <p>
                    Delivery charges, if applicable, depend on the destination
                    PIN code, shipment weight, dimensions and available delivery
                    service.
                  </p>

                  <div className="mt-5 bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <IndianRupee size={23} className="text-[#16834b]" />

                      <h3 className="font-bold text-[#073d27]">
                        Transparent Delivery Charges
                      </h3>
                    </div>

                    <p className="text-sm text-gray-600 leading-7">
                      Applicable delivery charges will be displayed during
                      checkout or communicated before order confirmation.
                    </p>
                  </div>

                  <p className="mt-5">
                    Delivery charges, where applicable, will be shown on the
                    order invoice. Refund eligibility for delivery charges will
                    depend on the reason for cancellation or failed delivery and
                    applicable law and policy.
                  </p>
                </section>

                {/* SECTION 04 */}
                <section id="packaging" className="scroll-mt-28">
                  <SectionHeading number="04" title="How orders are packed" />

                  <p>
                    We aim to pack products appropriately to help protect them
                    during transportation and delivery.
                  </p>

                  <div className="space-y-4 mt-6">
                    <PackagingCard
                      icon={<Package size={23} />}
                      title="Seeds and Agricultural Products"
                      description="Seed packets and similar products may be shipped in their manufacturer-sealed packaging with suitable outer packaging to help protect them from moisture and handling damage."
                    />

                    <PackagingCard
                      icon={<ShieldCheck size={23} />}
                      title="Traps, Lures and Repellents"
                      description="These products may be packed in their original sealed packaging. Liquid products should be packed upright with suitable protective material, where required."
                    />

                    <PackagingCard
                      icon={<Truck size={23} />}
                      title="Sprayers, Tools and Machinery"
                      description="Equipment, tarpaulins and machinery may be shipped in manufacturer cartons or other suitable packaging. Manuals and warranty documents, where supplied, should be checked after delivery."
                    />
                  </div>

                  <div className="mt-5 bg-amber-50 border border-amber-200 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <AlertTriangle size={21} className="text-amber-600" />

                      <h3 className="font-bold text-amber-900">
                        Equipment Assembly Notice
                      </h3>
                    </div>

                    <p className="text-sm text-amber-900 leading-7">
                      Delivery personnel may not be trained or authorised to
                      assemble, demonstrate or test equipment. Please refer to
                      the manufacturer's manual or contact the appropriate
                      support team.
                    </p>
                  </div>
                </section>

                {/* SECTION 05 */}
                <section id="restricted" className="scroll-mt-28">
                  <SectionHeading
                    number="05"
                    title="Restricted and non-serviceable areas"
                  />

                  <p>
                    Some PIN codes may have limited delivery coverage because of
                    location, transport availability, regulatory restrictions or
                    shipment characteristics.
                  </p>

                  <ul>
                    <li>
                      Remote and hilly locations may require additional delivery
                      time.
                    </li>

                    <li>
                      Island locations and out-of-delivery-area (ODA) PIN codes
                      may have limited service availability.
                    </li>

                    <li>
                      Bulky consignments may not be accepted by all transport
                      partners for certain destinations.
                    </li>

                    <li>
                      Certain agricultural products may be restricted from sale
                      or shipment in specific states or regions under applicable
                      regulations.
                    </li>
                  </ul>

                  <p>
                    If a product cannot legally or practically be shipped to
                    your address, we will contact you regarding the affected
                    order item and applicable cancellation or refund process.
                  </p>
                </section>

                {/* SECTION 06 */}
                <section id="receiving" className="scroll-mt-28">
                  <SectionHeading number="06" title="Receiving your order" />

                  <p>
                    Please check your shipment carefully when it arrives. The
                    following steps can help resolve delivery-related issues.
                  </p>

                  <div className="space-y-4 mt-6">
                    <ReceivingStep
                      number="01"
                      title="Check the outer packaging"
                      description="Inspect the parcel for visible damage before acknowledging delivery. If it is visibly damaged, record the issue with the delivery personnel or refuse delivery where appropriate."
                    />

                    <ReceivingStep
                      number="02"
                      title="Verify the products"
                      description="Open the parcel carefully and check the product names, quantities and pack sizes against your order."
                    />

                    <ReceivingStep
                      number="03"
                      title="Check product details"
                      description="For applicable agricultural products, check batch or lot numbers, manufacturing details and expiry dates printed on the packaging."
                    />

                    <ReceivingStep
                      number="04"
                      title="Report any issue"
                      description="Report damage, shortages, incorrect items, defective equipment or expired stock within 7 days of delivery, with supporting photographs."
                    />
                  </div>

                  <div className="mt-5 bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <ClipboardCheck size={22} className="text-[#16834b]" />

                      <h3 className="font-bold text-[#073d27]">
                        Delivery Inspection
                      </h3>
                    </div>

                    <p className="text-sm text-gray-600 leading-7">
                      Please retain your order ID, invoice and photographs of
                      any damaged or incorrect products when contacting customer
                      support.
                    </p>

                    <Link
                      to="/return-refund-policy"
                      className="inline-flex items-center gap-2 mt-4 text-[#16834b] font-bold text-sm hover:underline"
                    >
                      View Return & Refund Policy
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                </section>

                {/* SECTION 07 */}
                <section id="failed-delivery" className="scroll-mt-28">
                  <SectionHeading
                    number="07"
                    title="Failed or returned deliveries"
                  />

                  <p>
                    A shipment may be returned to us if delivery cannot be
                    completed for reasons such as:
                  </p>

                  <ul>
                    <li>Incomplete or incorrect delivery address.</li>

                    <li>
                      Recipient unavailable after the carrier's delivery
                      attempts.
                    </li>

                    <li>Delivery refused without a valid reason.</li>

                    <li>
                      The destination is non-serviceable or the shipment cannot
                      be delivered.
                    </li>
                  </ul>

                  <p>
                    Where a shipment is returned, we may contact you to discuss
                    re-dispatch or cancellation. Additional shipping charges may
                    apply for re-dispatch, where communicated and permitted by
                    applicable law.
                  </p>

                  <p>
                    Refunds for cancelled or returned orders will be handled
                    under our applicable cancellation and refund policy.
                  </p>

                  <Link
                    to="/return-refund-policy"
                    className="inline-flex items-center gap-2 mt-3 text-[#16834b] font-bold text-sm hover:underline"
                  >
                    View Return & Refund Policy
                    <ChevronRight size={16} />
                  </Link>
                </section>

                {/* SECTION 08 */}
                <section id="contact" className="scroll-mt-28">
                  <SectionHeading number="08" title="Delivery queries" />

                  <p>
                    If you have a question about dispatch, shipment tracking or
                    delivery, please contact our customer service team.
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

                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link
                        to="/track-order"
                        className="inline-flex items-center gap-2 bg-[#073d27] text-white px-5 py-3 rounded-lg text-sm font-bold hover:bg-[#16834b] transition"
                      >
                        <Truck size={17} />
                        Track Order
                      </Link>

                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 border border-[#073d27] text-[#073d27] px-5 py-3 rounded-lg text-sm font-bold hover:bg-green-50 transition"
                      >
                        Contact Us
                      </Link>
                    </div>

                    <p className="text-sm text-gray-600 mt-5">
                      Please keep your order ID ready when contacting us about a
                      shipment.
                    </p>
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
                      Safe and Reliable Delivery
                    </h3>
                  </div>

                  <p className="text-gray-300 text-sm leading-7">
                    Shubhvika aims to provide dependable order
                    processing, appropriate product packaging and transparent
                    delivery information to customers across India.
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

function PackagingCard({ icon, title, description }) {
    return (
        <div className="flex items-start gap-4 p-5 border border-gray-200 rounded-xl hover:border-green-300 transition">

            <div className="w-12 h-12 rounded-xl bg-[#e8f5e9] text-[#16834b] flex items-center justify-center shrink-0">
                {icon}
            </div>

            <div>
                <h3 className="font-bold text-[#073d27] mb-2">
                    {title}
                </h3>

                <p className="text-sm text-gray-600 leading-7">
                    {description}
                </p>
            </div>

        </div>
    );
}

function ReceivingStep({ number, title, description }) {
    return (
        <div className="flex gap-4">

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
