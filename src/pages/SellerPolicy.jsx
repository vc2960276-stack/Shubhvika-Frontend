
import React from 'react';
import { Link } from 'react-router-dom';
import {
    Printer,
    Phone,
    Mail,
    Clock,
    ShieldCheck,
    Store,
    FileText,
    Package,
    Truck,
    IndianRupee,
    AlertTriangle,
    ClipboardCheck,
    Users,
    ChevronRight,
    CheckCircle,
    Handshake,
    Sprout,
} from 'lucide-react';

const sections = [
    { id: 'status', title: 'Current status of the marketplace' },
    { id: 'who', title: 'Who can become a seller' },
    { id: 'onboarding', title: 'Onboarding and documents' },
    { id: 'listing-standards', title: 'Listing standards' },
    { id: 'fulfilment', title: 'Fulfilment and service levels' },
    { id: 'commercials', title: 'Commercial terms' },
    { id: 'conduct', title: 'Prohibited conduct and termination' },
    { id: 'register', title: 'Register your interest' },
];

export default function SellerPolicy() {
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
              <Handshake size={19} />
              Partner With Us
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Seller <span className="text-[#a9ed78]">Policy</span>
            </h1>

            <p className="mt-6 max-w-3xl text-gray-200 text-base md:text-lg leading-8">
              Terms for suppliers and brand partners who wish to sell seeds,
              traps and repellents, fertilizers or farm machinery through the
              Shubhvika marketplace in the future.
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
                    Questions about selling with us?
                  </h3>

                  <p className="text-gray-300 text-sm mb-5">
                    Contact our team for information about supplier and brand
                    partnerships.
                  </p>

                  <a
                    href="tel:+919650300157"
                    className="flex items-center gap-3 text-sm mb-4 hover:text-[#a9ed78]"
                  >
                    <Phone size={17} />
                    +91 8954176451                  </a>

                  <a
                    href="mailto:himaanixtrading@gmail.com?subject=Seller%20%2F%20Brand%20Partner%20Enquiry"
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
                {/* 01 STATUS */}
                <section id="status" className="scroll-mt-28">
                  <SectionHeading
                    number="01"
                    title="Current status of the marketplace"
                    icon={<Store size={22} />}
                  />

                  <div className="bg-[#f2f8f2] border border-green-100 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <ShieldCheck size={23} className="text-[#16834b]" />

                      <h3 className="font-bold text-[#073d27]">
                        Current Marketplace Status
                      </h3>
                    </div>

                    <p className="text-gray-700 leading-7">
                      Currently, products listed on the Shubhvika
                      marketplace are sold directly by Shubhvika. We
                      do not currently host independent third-party sellers.
                    </p>
                  </div>

                  <p className="mt-5">
                    This policy describes the proposed requirements and
                    conditions that may apply when third-party marketplace
                    selling is introduced in the future. Suppliers and brand
                    partners can register their interest in advance.
                  </p>

                  <p>
                    Seller onboarding will begin only after the marketplace
                    officially opens its third-party seller programme and the
                    applicable seller agreement is made available.
                  </p>
                </section>

                {/* 02 WHO CAN SELL */}
                <section id="who" className="scroll-mt-28">
                  <SectionHeading
                    number="02"
                    title="Who can become a seller"
                    icon={<Users size={22} />}
                  />

                  <p>
                    We intend to consider applications from eligible
                    manufacturers, importers and authorised distributors
                    operating in India.
                  </p>

                  <div className="space-y-4 mt-6">
                    <SellerCard
                      title="Seeds"
                      description="Businesses that comply with applicable seed laws, licensing requirements and state-level regulations, and offer varieties that are notified or truthfully labelled as required by law."
                      tag="Agricultural Seeds"
                    />

                    <SellerCard
                      title="Traps, Lures and Repellents"
                      description="Businesses that can provide product composition, intended-use information and properly sealed and labelled products, with applicable regulatory approvals where required."
                      tag="Crop Protection"
                    />

                    <SellerCard
                      title="Farm Machinery and Equipment"
                      description="Manufacturers and authorised distributors able to provide genuine products, applicable certifications and manufacturer-backed warranty or service support in India."
                      tag="Agricultural Equipment"
                    />

                    <SellerCard
                      title="Fertilizers and Other Agricultural Products"
                      description="Eligible manufacturers and authorised distributors with the licences, registrations and product documentation required for their respective product categories."
                      tag="Agricultural Supplies"
                    />
                  </div>

                  <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <AlertTriangle size={21} className="text-amber-600" />

                      <h3 className="font-bold text-amber-900">
                        Eligibility Requirement
                      </h3>
                    </div>

                    <p className="text-sm text-amber-900 leading-7">
                      Prospective sellers must hold the registrations, licences,
                      permissions and certifications applicable to their
                      business and product categories.
                    </p>
                  </div>

                  <p className="mt-5">
                    Sellers must also be able to issue applicable tax invoices
                    and comply with Indian tax and consumer protection
                    requirements.
                  </p>
                </section>

                {/* 03 ONBOARDING */}
                <section id="onboarding" className="scroll-mt-28">
                  <SectionHeading
                    number="03"
                    title="Onboarding and documents"
                    icon={<ClipboardCheck size={22} />}
                  />

                  <p>
                    Before any seller account or product listing is approved,
                    prospective partners may be asked to submit the following
                    documents and information:
                  </p>

                  <div className="space-y-3 mt-6">
                    <DocumentItem
                      number="01"
                      title="Business Registration"
                      description="Certificate of incorporation, partnership deed, proprietorship proof or other applicable business registration documents."
                    />

                    <DocumentItem
                      number="02"
                      title="PAN and GSTIN"
                      description="Valid PAN details and GST registration information, where applicable."
                    />

                    <DocumentItem
                      number="03"
                      title="Regulatory Licences"
                      description="Product-specific licences, registrations, approvals and certifications required under applicable laws."
                    />

                    <DocumentItem
                      number="04"
                      title="Product Information"
                      description="Product name, brand, variety or model, pack sizes, MRP, label artwork, specifications and applicable product documentation."
                    />

                    <DocumentItem
                      number="05"
                      title="Machinery Documents"
                      description="Manufacturer warranty conditions, user manuals, service details and relevant certifications, where applicable."
                    />

                    <DocumentItem
                      number="06"
                      title="Bank Account Details"
                      description="Valid bank account information for seller settlements and financial verification."
                    />

                    <DocumentItem
                      number="07"
                      title="Seller Agreement"
                      description="A signed seller agreement covering marketplace rules, commercial terms and seller responsibilities."
                    />
                  </div>

                  <p className="mt-6">
                    We may verify submitted information before approving a
                    seller or activating any product listing. Documents may also
                    be re-verified periodically or when a complaint or
                    compliance concern arises.
                  </p>
                </section>

                {/* 04 LISTING */}
                <section id="listing-standards" className="scroll-mt-28">
                  <SectionHeading
                    number="04"
                    title="Listing standards"
                    icon={<FileText size={22} />}
                  />

                  <p>
                    Sellers will be responsible for ensuring that all product
                    listings are accurate, complete and compliant with
                    applicable Indian laws.
                  </p>

                  <div className="space-y-4 mt-6">
                    <StandardItem
                      title="Permitted Products"
                      description="Only products legally permitted for sale in India and approved under the marketplace's category requirements may be listed. Applicable state-level restrictions must be followed."
                    />

                    <StandardItem
                      title="Accurate Product Claims"
                      description="Product descriptions must match the manufacturer's packet, label or manual. Sellers must not make unsupported claims about crop yield, pest control, catches or product benefits."
                    />

                    <StandardItem
                      title="Pricing and MRP"
                      description="The selling price must not exceed the applicable printed MRP. Any advertised discount must be genuine and accurately represented."
                    />

                    <StandardItem
                      title="Genuine Product Images"
                      description="Images should accurately represent the actual product, packaging and specifications. Unrelated product photographs or misleading images must not be used."
                    />

                    <StandardItem
                      title="Expiry and Batch Details"
                      description="Products must meet applicable shelf-life and validity requirements. Relevant batch numbers, germination information, manufacturing details and expiry information must be clearly available where required."
                    />
                  </div>
                </section>

                {/* 05 FULFILMENT */}
                <section id="fulfilment" className="scroll-mt-28">
                  <SectionHeading
                    number="05"
                    title="Fulfilment and service levels"
                    icon={<Truck size={22} />}
                  />

                  <p>
                    Approved sellers will be responsible for fulfilling orders
                    in accordance with the marketplace's operational
                    requirements.
                  </p>

                  <div className="space-y-4 mt-6">
                    <SellerCard
                      title="Order Dispatch"
                      description="Sellers must dispatch accepted orders within the applicable dispatch window published in our Shipping Policy."
                      tag="Dispatch"
                    />

                    <SellerCard
                      title="Packaging and Product Condition"
                      description="Products must be packed securely and, where applicable, supplied in the manufacturer's original sealed packaging."
                      tag="Packaging"
                    />

                    <SellerCard
                      title="Tracking Information"
                      description="Sellers must provide accurate shipment and tracking information through the marketplace's designated process."
                      tag="Tracking"
                    />

                    <SellerCard
                      title="Returns and Refunds"
                      description="Sellers must cooperate with applicable Return & Refund and Cancellation Policies, including cases involving damaged, incorrect, defective or expired products."
                      tag="Customer Service"
                    />

                    <SellerCard
                      title="Customer Complaints"
                      description="Sellers must respond to complaints referred by the marketplace within 2 working days and provide relevant information to support resolution."
                      tag="Complaints"
                    />
                  </div>

                  <p className="mt-6">
                    Please review the following marketplace policies:
                  </p>

                  <div className="flex flex-wrap gap-3 mt-4">
                    <InlinePolicyLink
                      to="/shipping-policy"
                      label="Shipping Policy"
                    />

                    <InlinePolicyLink
                      to="/return-refund-policy"
                      label="Return & Refund Policy"
                    />

                    <InlinePolicyLink
                      to="/cancellation-policy"
                      label="Cancellation Policy"
                    />

                    <InlinePolicyLink
                      to="/grievance-redressal"
                      label="Grievance Redressal"
                    />
                  </div>
                </section>

                {/* 06 COMMERCIALS */}
                <section id="commercials" className="scroll-mt-28">
                  <SectionHeading
                    number="06"
                    title="Commercial terms"
                    icon={<IndianRupee size={22} />}
                  />

                  <p>
                    Commercial arrangements between Shubhvika and
                    approved sellers will be documented in the applicable seller
                    agreement.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4 mt-6">
                    <CommercialCard
                      title="Commission and Listing Fees"
                      description="Any applicable marketplace commission, listing fee or other service charge will be communicated in the seller agreement."
                    />

                    <CommercialCard
                      title="Settlement Cycles"
                      description="Seller settlement schedules and applicable payment conditions will be specified in the seller agreement."
                    />

                    <CommercialCard
                      title="Payment Charges"
                      description="Applicable payment-gateway charges and other agreed transaction costs will be disclosed in the commercial terms."
                    />

                    <CommercialCard
                      title="Refunds and Adjustments"
                      description="Settlements may be adjusted for agreed fees, refunds, chargebacks and other amounts attributable to the seller under the agreement."
                    />
                  </div>

                  <p className="mt-6">
                    Settlements are intended to be processed through bank
                    transfer against applicable tax-compliant invoices and
                    agreed commercial documentation.
                  </p>

                  <div className="mt-5 bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                    <p className="text-sm text-gray-700 leading-7">
                      Commission rates, payment cycles and other financial terms
                      are not fixed by this policy. They will be communicated
                      separately before seller onboarding.
                    </p>
                  </div>
                </section>

                {/* 07 CONDUCT */}
                <section id="conduct" className="scroll-mt-28">
                  <SectionHeading
                    number="07"
                    title="Prohibited conduct and termination"
                    icon={<AlertTriangle size={22} />}
                  />

                  <p>
                    Sellers must follow this policy, their seller agreement and
                    all applicable laws and regulations.
                  </p>

                  <p className="mt-4">
                    Depending on the nature and seriousness of a violation,
                    Shubhvika may suspend a listing, restrict a
                    seller account or terminate a seller relationship in
                    accordance with the applicable agreement and law.
                  </p>

                  <div className="space-y-3 mt-6">
                    {[
                      "Selling counterfeit, adulterated, expired or unauthorised products.",
                      "Providing false, misleading or legally non-compliant product information.",
                      "Breaching applicable MRP, labelling or product safety requirements.",
                      "Repeated late dispatch, inadequate packaging or unresolved customer complaints.",
                      "Contacting customers to divert marketplace orders outside the platform.",
                      "Misusing customer information or marketplace systems.",
                      "Breaching the seller agreement or applicable Indian laws.",
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-4 bg-[#f2f8f2] border border-green-100 rounded-lg"
                      >
                        <AlertTriangle
                          size={18}
                          className="text-[#16834b] mt-0.5 shrink-0"
                        />

                        <p className="text-sm text-gray-700 leading-6">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 08 REGISTER */}
                <section id="register" className="scroll-mt-28">
                  <SectionHeading
                    number="08"
                    title="Register your interest"
                    icon={<Handshake size={22} />}
                  />

                  <p>
                    Manufacturers, suppliers, distributors and brand partners
                    interested in joining the Shubhvika marketplace
                    in the future may contact our team by email.
                  </p>

                  <div className="mt-6 bg-[#073d27] text-white rounded-2xl p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                        <Handshake size={25} className="text-[#a9ed78]" />
                      </div>

                      <div>
                        <h3 className="text-xl font-extrabold">
                          Become a Partner
                        </h3>

                        <p className="text-gray-300 text-sm">
                          Register your interest with our team.
                        </p>
                      </div>
                    </div>

                    <p className="text-gray-300 text-sm leading-7 mb-5">
                      Please include the following information in your enquiry:
                    </p>

                    <ul className="space-y-3 mb-7">
                      {[
                        "Company or business name.",
                        "Contact person and contact details.",
                        "Product categories you wish to offer.",
                        "Business registrations and licences held.",
                        "Brands or products represented.",
                        "States and locations you can serve.",
                      ].map((item, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3 text-sm text-gray-200"
                        >
                          <CheckCircle
                            size={17}
                            className="text-[#a9ed78] mt-0.5 shrink-0"
                          />

                          {item}
                        </li>
                      ))}
                    </ul>

                    <a
                      href="mailto:himaanixtrading@gmail.com?subject=Seller%20%2F%20Brand%20Partner%20Enquiry"
                      className="inline-flex items-center gap-2 bg-[#a9ed78] text-[#073d27] px-6 py-3 rounded-lg font-bold hover:bg-white transition"
                    >
                      <Mail size={18} />
                      Send Seller Enquiry
                    </a>

                    <p className="text-xs text-gray-400 mt-5">
                      Sending an enquiry does not automatically create a seller
                      account or guarantee marketplace approval.
                    </p>
                  </div>
                </section>

                {/* RELATED POLICIES */}
                <section className="border-t border-gray-200 pt-8">
                  <h3 className="text-xl font-extrabold text-[#073d27] mb-5">
                    Related Policies
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <PolicyLink
                      to="/bulk-order-terms"
                      label="Bulk Order Terms"
                    />

                    <PolicyLink
                      to="/intellectual-property"
                      label="Intellectual Property"
                    />

                    <PolicyLink to="/disclaimer" label="Disclaimer" />

                    <PolicyLink to="/terms" label="Terms & Conditions" />

                    <PolicyLink to="/privacy" label="Privacy Policy" />

                    <PolicyLink
                      to="/grievance-redressal"
                      label="Grievance Redressal"
                    />
                  </div>
                </section>

                {/* FINAL NOTE */}
                <div className="bg-[#f2f8f2] border border-green-100 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Sprout size={25} className="text-[#16834b]" />

                    <h3 className="font-extrabold text-[#073d27] text-lg">
                      Growing Together
                    </h3>
                  </div>

                  <p className="text-gray-600 text-sm leading-7">
                    We look forward to building responsible partnerships with
                    manufacturers, suppliers and agricultural brands that share
                    our commitment to quality, transparency and better farming.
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

function SellerCard({ title, description, tag }) {
    return (
        <div className="border border-gray-200 rounded-xl p-5 hover:border-green-300 transition">

            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">

                <h3 className="font-bold text-[#073d27] text-lg">
                    {title}
                </h3>

                <span className="text-xs font-bold bg-[#e8f5e9] text-[#16834b] px-3 py-1 rounded-full">
                    {tag}
                </span>

            </div>

            <p className="text-sm text-gray-600 leading-7">
                {description}
            </p>

        </div>
    );
}

function DocumentItem({ number, title, description }) {
    return (
        <div className="flex items-start gap-4 border border-gray-200 rounded-xl p-4">

            <div className="w-10 h-10 rounded-lg bg-[#e8f5e9] text-[#16834b] flex items-center justify-center font-extrabold text-sm shrink-0">
                {number}
            </div>

            <div>
                <h3 className="font-bold text-[#073d27] mb-1">
                    {title}
                </h3>

                <p className="text-sm text-gray-600 leading-6">
                    {description}
                </p>
            </div>

        </div>
    );
}

function StandardItem({ title, description }) {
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

function CommercialCard({ title, description }) {
    return (
        <div className="border border-gray-200 rounded-xl p-5">

            <h3 className="font-bold text-[#073d27] mb-2">
                {title}
            </h3>

            <p className="text-sm text-gray-600 leading-7">
                {description}
            </p>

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
