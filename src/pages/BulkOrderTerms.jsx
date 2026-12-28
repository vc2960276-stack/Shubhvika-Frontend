
import React from 'react';
import { Link } from 'react-router-dom';
import {
    Printer,
    Phone,
    Mail,
    Building2,
    FileText,
    IndianRupee,
    ShieldCheck,
    ClipboardCheck,
    Truck,
    Package,
    Scale,
    AlertTriangle,
    CheckCircle,
    Clock,
    Sprout,
    Wrench,
    CalendarDays,
    ChevronRight,
    Handshake,
    Receipt,
    Landmark,
} from 'lucide-react';

const sections = [
    { id: 'scope', title: 'Who these terms are for' },
    { id: 'quotations', title: 'Requesting and accepting a quotation' },
    { id: 'payment', title: 'Payment and credit terms' },
    { id: 'licences', title: 'Licences and compliance' },
    { id: 'delivery', title: 'Packaging, delivery and risk' },
    { id: 'quality', title: 'Quality, samples and claims' },
    { id: 'cancellation', title: 'Cancellation of bulk orders' },
    { id: 'law', title: 'Governing law' },
];

export default function BulkOrderTerms() {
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
              <Building2 size={19} />
              Business & Institutional Orders
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Bulk Order <span className="text-[#a9ed78]">Terms</span>
            </h1>

            <p className="mt-6 max-w-3xl text-gray-200 text-base md:text-lg leading-8">
              Quotations, payments, credit arrangements, licences, delivery and
              quality conditions for bulk orders of seeds, sprayers, tarpaulins
              and agricultural equipment.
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
                    Need a bulk quotation?
                  </h3>

                  <p className="text-gray-300 text-sm mb-5">
                    Contact our team with your product requirements, quantity
                    and delivery location.
                  </p>

                  <a
                    href="tel:+919650300157"
                    className="flex items-center gap-3 text-sm mb-4 hover:text-[#a9ed78]"
                  >
                    <Phone size={17} />
                    +91 8954176451                  </a>

                  <a
                    href="mailto:himaanixtrading@gmail.com?subject=Bulk%20Order%20Enquiry"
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

            {/* MAIN CONTENT */}
            <article className="lg:col-span-8">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-10 space-y-12">
                {/* 01 SCOPE */}
                <section id="scope" className="scroll-mt-28">
                  <SectionHeading
                    number="01"
                    title="Who these terms are for"
                    icon={<Building2 size={22} />}
                  />

                  <p>
                    These terms apply to quotation-based bulk orders placed by
                    institutional and business buyers, including:
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4 mt-6">
                    <BuyerCard
                      icon={<UsersIcon />}
                      title="Co-operatives and FPOs"
                      description="Farmer Producer Organisations and agricultural co-operative societies."
                    />

                    <BuyerCard
                      icon={<Building2 size={22} />}
                      title="Dealer Networks"
                      description="Agricultural dealers, distributors and authorised resellers."
                    />

                    <BuyerCard
                      icon={<Sprout size={22} />}
                      title="Plantations"
                      description="Plantation operators and agricultural businesses."
                    />

                    <BuyerCard
                      icon={<Landmark size={22} />}
                      title="Institutions"
                      description="Universities, government departments and other institutional buyers."
                    />
                  </div>

                  <p className="mt-6">
                    These terms cover bulk seeds, sprayers, tarpaulins and
                    agricultural equipment supplied against a written quotation.
                  </p>

                  <p className="mt-4">
                    Individual retail orders placed through the website shopping
                    cart are governed by our{" "}
                    <Link
                      to="/terms"
                      className="text-[#16834b] font-bold hover:underline"
                    >
                      Terms & Conditions
                    </Link>
                    .
                  </p>

                  <div className="mt-6">
                    <Link
                      to="/products/institutional"
                      className="inline-flex items-center gap-2 bg-[#e8f5e9] text-[#16834b] px-5 py-3 rounded-lg font-bold text-sm hover:bg-[#d4edda] transition"
                    >
                      <Package size={18} />
                      Explore Bulk & Institutional Products
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                </section>

                {/* 02 QUOTATIONS */}
                <section id="quotations" className="scroll-mt-28">
                  <SectionHeading
                    number="02"
                    title="Requesting and accepting a quotation"
                    icon={<FileText size={22} />}
                  />

                  <p>
                    Buyers seeking a bulk supply arrangement may contact
                    Shubhvika with their requirements.
                  </p>

                  <div className="space-y-5 mt-6">
                    <StepItem
                      number="01"
                      title="Send your requirements"
                      description="Share the product name, seed variety or machinery model, quantity, packaging requirements, delivery location and expected delivery timeline."
                    />

                    <StepItem
                      number="02"
                      title="Receive a written quotation"
                      description="Our team will provide a quotation stating the applicable price, GST, packaging, delivery conditions, lead time and payment terms."
                    />

                    <StepItem
                      number="03"
                      title="Quotation validity"
                      description="A quotation is valid for 15 days from its issue date unless a different validity period is specifically mentioned in the quotation."
                    />

                    <StepItem
                      number="04"
                      title="Confirm your order"
                      description="An order is treated as confirmed when the buyer accepts the quotation in writing, such as through email or an authorised purchase order, and the applicable payment conditions are met."
                    />
                  </div>

                  <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <CalendarDays size={21} className="text-[#16834b]" />
                      <h3 className="font-bold text-[#073d27]">
                        Quotation Validity
                      </h3>
                    </div>

                    <p className="text-2xl font-extrabold text-[#16834b]">
                      15 Days
                    </p>

                    <p className="text-sm text-gray-600 mt-1">
                      From the quotation date, unless otherwise specified.
                    </p>
                  </div>

                  <div className="mt-6 bg-[#073d27] rounded-xl p-6 text-white">
                    <h3 className="font-bold text-lg mb-3">
                      Request a Bulk Quotation
                    </h3>

                    <p className="text-gray-300 text-sm leading-7 mb-5">
                      Email your product requirements and delivery details to
                      our business team.
                    </p>

                    <a
                      href="mailto:himaanixtrading@gmail.com?subject=Bulk%20Order%20Quotation%20Request"
                      className="inline-flex items-center gap-2 bg-[#a9ed78] text-[#073d27] px-5 py-3 rounded-lg font-bold hover:bg-white transition"
                    >
                      <Mail size={18} />
                      Request Quotation
                    </a>
                  </div>
                </section>

                {/* 03 PAYMENT */}
                <section id="payment" className="scroll-mt-28">
                  <SectionHeading
                    number="03"
                    title="Payment and credit terms"
                    icon={<IndianRupee size={22} />}
                  />

                  <div className="bg-[#f2f8f2] border border-green-100 rounded-xl p-6 mb-6">
                    <div className="flex items-center gap-3 mb-3">
                      <IndianRupee size={23} className="text-[#16834b]" />
                      <h3 className="font-bold text-[#073d27]">
                        Advance Payment
                      </h3>
                    </div>

                    <p className="text-gray-700 leading-7">
                      Advance payment is required unless alternative credit
                      terms have been agreed in writing between the buyer and
                      Shubhvika.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <PaymentCard
                      title="Accepted payment methods"
                      description="Bulk-order payments may be made through bank transfer (NEFT, RTGS or IMPS) or UPI against the applicable proforma invoice."
                      icon={<Landmark size={22} />}
                    />

                    <PaymentCard
                      title="Tax invoice"
                      description="A GST tax invoice is intended to be issued on dispatch, in accordance with applicable GST requirements."
                      icon={<Receipt size={22} />}
                    />

                    <PaymentCard
                      title="Credit arrangements"
                      description="Credit is available only where specifically agreed in writing. The applicable credit period and conditions will be stated in the agreement."
                      icon={<FileText size={22} />}
                    />

                    <PaymentCard
                      title="Overdue payments"
                      description="Overdue amounts may attract interest at the rate agreed in the written credit arrangement. Further dispatches may be paused where permitted under the agreement."
                      icon={<Clock size={22} />}
                    />

                    <PaymentCard
                      title="Quotation price changes"
                      description="Quoted prices are firm for the stated quantity and quotation validity period. Statutory changes in GST or duties after quotation may be passed through as applicable."
                      icon={<IndianRupee size={22} />}
                    />
                  </div>
                </section>

                {/* 04 LICENCES */}
                <section id="licences" className="scroll-mt-28">
                  <SectionHeading
                    number="04"
                    title="Licences and compliance"
                    icon={<ShieldCheck size={22} />}
                  />

                  <p>
                    Buyers and resellers must hold the licences and
                    registrations required for their business activities and
                    product categories.
                  </p>

                  <div className="space-y-4 mt-6">
                    <ComplianceCard
                      title="Seed resale licence"
                      description="Buyers who stock or resell seeds must hold the applicable seed licence required by their State Agriculture Department under the Seeds (Control) Order, 1983, and provide a copy before dispatch where required."
                    />

                    <ComplianceCard
                      title="Lawful use in India"
                      description="Products are supplied for lawful use within India. Export arrangements require a separate written agreement and compliance with applicable export regulations."
                    />

                    <ComplianceCard
                      title="State-level restrictions"
                      description="The buyer is responsible for checking and complying with applicable state-level restrictions on seed varieties and other regulated products."
                    />

                    <ComplianceCard
                      title="Storage and equipment safety"
                      description="The buyer is responsible for appropriate storage conditions and safe operation of equipment at its premises, following manufacturer instructions and applicable requirements."
                    />
                  </div>

                  <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <AlertTriangle size={21} className="text-amber-600" />
                      <h3 className="font-bold text-amber-900">
                        Compliance Responsibility
                      </h3>
                    </div>

                    <p className="text-sm text-amber-900 leading-7">
                      Buyers should provide accurate licence and registration
                      information before dispatch whenever required for the
                      relevant products.
                    </p>
                  </div>
                </section>

                {/* 05 DELIVERY */}
                <section id="delivery" className="scroll-mt-28">
                  <SectionHeading
                    number="05"
                    title="Packaging, delivery and risk"
                    icon={<Truck size={22} />}
                  />

                  <div className="space-y-4">
                    <DeliveryCard
                      title="Standard packaging"
                      description="Standard packaging will be described in the quotation. Custom packaging and private labelling may be arranged on request and may extend the lead time."
                    />

                    <DeliveryCard
                      title="Delivery terms and freight"
                      description="Delivery terms, such as Ex-Works or FOR destination, and responsibility for freight charges will be specified in the quotation."
                    />

                    <DeliveryCard
                      title="Transfer of risk"
                      description="Unless the quotation states otherwise, risk passes on delivery to the carrier for Ex-Works terms and on delivery at the destination for FOR terms, subject to the agreed contract and applicable law."
                    />

                    <DeliveryCard
                      title="Documents supplied"
                      description="A packing list and applicable GST invoice will accompany each consignment. Machinery may also include manufacturer warranty cards and user manuals."
                    />

                    <DeliveryCard
                      title="Transit damage and shortages"
                      description="Shortages or visible transit damage should be noted on the carrier's delivery document and reported within 48 hours with supporting photographs."
                    />
                  </div>

                  <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <Package size={21} className="text-[#16834b]" />
                      <h3 className="font-bold text-[#073d27]">
                        Delivery Documentation
                      </h3>
                    </div>

                    <p className="text-sm text-gray-600 leading-7">
                      Buyers should check the consignment, packing list and
                      accompanying documents at the time of delivery.
                    </p>
                  </div>
                </section>

                {/* 06 QUALITY */}
                <section id="quality" className="scroll-mt-28">
                  <SectionHeading
                    number="06"
                    title="Quality, samples and claims"
                    icon={<ClipboardCheck size={22} />}
                  />

                  <div className="space-y-4">
                    <QualityCard
                      icon={<Sprout size={22} />}
                      title="Seed quality and packaging"
                      description="Seed lots are supplied in the manufacturer's sealed packs with applicable lot number, germination percentage, physical purity and validity details printed on the pack, as required by applicable seed laws."
                    />

                    <QualityCard
                      icon={<Wrench size={22} />}
                      title="Machinery and equipment"
                      description="Machinery and equipment are supplied new in the manufacturer's packaging, with applicable warranty cards and manuals. Warranty service is handled through the manufacturer's service network, where applicable."
                    />

                    <QualityCard
                      icon={<Package size={22} />}
                      title="Pre-shipment samples"
                      description="Pre-shipment samples may be provided on request, subject to availability and the terms agreed in the quotation. Acceptance of a sample constitutes acceptance of the agreed sample specification."
                    />

                    <QualityCard
                      icon={<Clock size={22} />}
                      title="Quality claim window"
                      description="Quality claims should be raised within 15 days of delivery, with the relevant lot or serial number and a retained sample or the affected unit."
                    />

                    <QualityCard
                      icon={<Scale size={22} />}
                      title="Disputed seed-quality results"
                      description="Disputed seed-quality results may be referred to a notified seed-testing laboratory. The applicable statutory procedure and legal requirements will govern the assessment."
                    />
                  </div>

                  <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-5">
                    <h3 className="font-bold text-amber-900 mb-2">
                      Quality claim resolution
                    </h3>

                    <p className="text-sm text-amber-900 leading-7">
                      Under the supplied bulk-order terms, the proposed remedy
                      for an accepted quality claim is replacement of the
                      non-conforming goods or refund of their price, subject to
                      the agreed quotation, contract and applicable law.
                    </p>
                  </div>
                </section>

                {/* 07 CANCELLATION */}
                <section id="cancellation" className="scroll-mt-28">
                  <SectionHeading
                    number="07"
                    title="Cancellation of bulk orders"
                    icon={<AlertTriangle size={22} />}
                  />

                  <div className="bg-[#f2f8f2] border border-green-100 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Handshake size={23} className="text-[#16834b]" />
                      <h3 className="font-bold text-[#073d27]">
                        Written Agreement Required
                      </h3>
                    </div>

                    <p className="text-gray-700 leading-7">
                      Because bulk goods may be specially procured, packed or
                      prepared to order, a confirmed bulk order may be cancelled
                      only with the written agreement of Shubhvika.
                    </p>
                  </div>

                  <p className="mt-5">
                    Where cancellation is approved, costs already incurred for
                    custom packaging, labels, procurement or other agreed
                    activities may be deducted from any applicable refund,
                    subject to the written agreement and applicable law.
                  </p>

                  <div className="mt-6">
                    <Link
                      to="/cancellation-policy"
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#16834b] hover:underline"
                    >
                      Read Retail Cancellation Policy
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                </section>

                {/* 08 LAW */}
                <section id="law" className="scroll-mt-28">
                  <SectionHeading
                    number="08"
                    title="Governing law"
                    icon={<Scale size={22} />}
                  />

                  <p>
                    These Bulk Order Terms are intended to be governed by the
                    laws of India.
                  </p>

                  <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Landmark size={23} className="text-[#16834b]" />
                      <h3 className="font-bold text-[#073d27]">Jurisdiction</h3>
                    </div>

                    <p className="text-gray-700 leading-7">
                      The supplied terms specify the courts at Jaipur, Rajasthan
                      as having exclusive jurisdiction, subject to applicable
                      law and the validity of the agreed jurisdiction clause.
                    </p>
                  </div>

                  <p className="mt-5">
                    Please also refer to the governing-law provisions in our
                    <Link
                      to="/terms"
                      className="text-[#16834b] font-bold hover:underline"
                    >
                      {" "}
                      Terms & Conditions
                    </Link>
                    .
                  </p>
                </section>

                {/* RELATED POLICIES */}
                <section className="border-t border-gray-200 pt-8">
                  <h3 className="text-xl font-extrabold text-[#073d27] mb-5">
                    Related Policies
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <PolicyLink
                      to="/products/institutional"
                      label="Bulk & Institutional Range"
                    />

                    <PolicyLink to="/seller-policy" label="Seller Policy" />

                    <PolicyLink to="/shipping-policy" label="Shipping Policy" />

                    <PolicyLink to="/terms" label="Terms & Conditions" />

                    <PolicyLink
                      to="/return-refund-policy"
                      label="Return & Refund Policy"
                    />

                    <PolicyLink to="/payment-policy" label="Payment Policy" />

                    <PolicyLink
                      to="/grievance-redressal"
                      label="Grievance Redressal"
                    />
                  </div>
                </section>

                {/* FINAL NOTE */}
                <div className="bg-[#073d27] text-white rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Handshake size={25} className="text-[#a9ed78]" />

                    <h3 className="font-extrabold text-lg">
                      Building Long-Term Business Partnerships
                    </h3>
                  </div>

                  <p className="text-gray-300 text-sm leading-7">
                    Shubhvika welcomes enquiries from co-operatives,
                    FPOs, dealers, institutions and agricultural businesses
                    seeking bulk supply arrangements. Each confirmed bulk order
                    will be governed by its accepted quotation and applicable
                    written agreement.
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

function BuyerCard({ icon, title, description }) {
    return (
        <div className="border border-gray-200 rounded-xl p-5">
            <div className="w-11 h-11 rounded-xl bg-[#e8f5e9] text-[#16834b] flex items-center justify-center mb-4">
                {icon}
            </div>

            <h3 className="font-bold text-[#073d27] mb-2">
                {title}
            </h3>

            <p className="text-sm text-gray-600 leading-7">
                {description}
            </p>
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

function PaymentCard({ title, description, icon }) {
    return (
        <div className="flex items-start gap-4 border border-gray-200 rounded-xl p-5">
            <div className="w-11 h-11 rounded-xl bg-[#e8f5e9] text-[#16834b] flex items-center justify-center shrink-0">
                {icon}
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

function ComplianceCard({ title, description }) {
    return (
        <div className="flex items-start gap-3 p-4 bg-[#f7faf7] border border-gray-100 rounded-xl">
            <CheckCircle
                size={20}
                className="text-[#16834b] mt-0.5 shrink-0"
            />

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

function DeliveryCard({ title, description }) {
    return (
        <div className="flex items-start gap-3 p-4 border border-gray-200 rounded-xl">
            <Truck
                size={20}
                className="text-[#16834b] mt-0.5 shrink-0"
            />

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

function QualityCard({ icon, title, description }) {
    return (
        <div className="flex items-start gap-4 border border-gray-200 rounded-xl p-5">
            <div className="w-11 h-11 rounded-xl bg-[#e8f5e9] text-[#16834b] flex items-center justify-center shrink-0">
                {icon}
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

function UsersIcon() {
    return <Building2 size={22} />;
}
