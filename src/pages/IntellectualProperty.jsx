
import React from 'react';
import { Link } from 'react-router-dom';
import {
    Printer,
    Phone,
    Mail,
    ShieldCheck,
    Copyright,
    FileText,
    Image,
    Globe,
    AlertTriangle,
    Ban,
    CheckCircle,
    Scale,
    Flag,
    Handshake,
    ChevronRight,
    ExternalLink,
    ClipboardList,
    MessageSquareWarning,
} from 'lucide-react';

const sections = [
    { id: 'ownership', title: 'What we own' },
    { id: 'permitted-use', title: 'What you may do' },
    { id: 'prohibited-use', title: 'What you may not do' },
    { id: 'counterfeits', title: 'Counterfeit and look-alike products' },
    { id: 'takedown', title: 'Reporting infringement' },
    { id: 'permissions', title: 'Asking for permission' },
];

export default function IntellectualProperty() {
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
              <Copyright size={19} />
              Legal
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Intellectual{" "}
              <span className="text-[#a9ed78]">Property Policy</span>
            </h1>

            <p className="mt-6 max-w-3xl text-gray-200 text-base md:text-lg leading-8">
              Understand who owns the content on the Shubhvika
              marketplace, what you may and may not do with it, and how to
              report suspected intellectual property infringement.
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
                    Questions about intellectual property?
                  </h3>

                  <p className="text-gray-300 text-sm mb-5">
                    Contact our team for brand permissions, copyright concerns
                    or infringement reports.
                  </p>

                  <a
                    href="tel:+919650300157"
                    className="flex items-center gap-3 text-sm mb-4 hover:text-[#a9ed78]"
                  >
                    <Phone size={17} />
                    +91 8954176451                  </a>

                  <a
                    href="mailto:himaanixtrading@gmail.com?subject=Intellectual%20Property%20Enquiry"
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
                {/* 01 OWNERSHIP */}
                <section id="ownership" className="scroll-mt-28">
                  <SectionHeading
                    number="01"
                    title="What we own"
                    icon={<Copyright size={22} />}
                  />

                  <p>
                    Unless otherwise stated, the Shubhvika name,
                    logo and wordmark, original product descriptions, website
                    photographs, illustrations, page layouts, catalogue database
                    and website software are owned by or licensed to SAMRIDDHI
                    ENTERPRISES.
                  </p>

                  <p className="mt-4">
                    These materials may be protected under the Copyright Act,
                    1957, the Trade Marks Act, 1999 and other applicable
                    intellectual property laws in India.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4 mt-6">
                    <OwnershipCard
                      icon={<Image size={22} />}
                      title="Website Content"
                      description="Original photographs, illustrations, written descriptions, graphics and page designs."
                    />

                    <OwnershipCard
                      icon={<Globe size={22} />}
                      title="Brand Identity"
                      description="Shubhvika name, logo, wordmark and associated brand materials."
                    />

                    <OwnershipCard
                      icon={<FileText size={22} />}
                      title="Product Catalogue"
                      description="Original catalogue arrangements, product information compiled by us and database structure."
                    />

                    <OwnershipCard
                      icon={<ShieldCheck size={22} />}
                      title="Website Software"
                      description="Website code, software components and original technical materials, where owned or licensed by us."
                    />
                  </div>

                  <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <InfoIcon />
                      <h3 className="font-bold text-[#073d27]">
                        Third-party brand ownership
                      </h3>
                    </div>

                    <p className="text-sm text-gray-600 leading-7">
                      Third-party brand names, logos, trademarks and product
                      names appearing on product labels or listings belong to
                      their respective owners. Their appearance on our
                      marketplace does not mean that we own those trademarks.
                    </p>
                  </div>
                </section>

                {/* 02 PERMITTED USE */}
                <section id="permitted-use" className="scroll-mt-28">
                  <SectionHeading
                    number="02"
                    title="What you may do"
                    icon={<CheckCircle size={22} />}
                  />

                  <p>
                    Subject to applicable law and any additional conditions
                    stated on the website, you may use our website content for
                    the following personal and limited purposes:
                  </p>

                  <div className="space-y-4 mt-6">
                    <PermissionItem
                      title="View website content"
                      description="Browse, view, print or save website pages for your own non-commercial use in connection with purchasing from us."
                    />

                    <PermissionItem
                      title="Share product links"
                      description="Share links to our product pages through messages, email or social media."
                    />

                    <PermissionItem
                      title="Quote short extracts"
                      description="Quote short extracts of product information for a genuine review or comparison, with appropriate attribution and a link to the original page."
                    />
                  </div>

                  <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                    <p className="text-sm text-gray-600 leading-7">
                      The permissions above do not transfer ownership of our
                      intellectual property or grant a general commercial
                      licence to use our content.
                    </p>
                  </div>
                </section>

                {/* 03 PROHIBITED USE */}
                <section id="prohibited-use" className="scroll-mt-28">
                  <SectionHeading
                    number="03"
                    title="What you may not do"
                    icon={<Ban size={22} />}
                  />

                  <p>
                    Without our prior written permission or another valid legal
                    basis, you must not:
                  </p>

                  <div className="space-y-3 mt-6">
                    <ProhibitedItem
                      title="Copy or scrape catalogue content"
                      description="Copy, scrape or bulk-download product listings, images, prices or catalogue information to create another catalogue or price-comparison service."
                    />

                    <ProhibitedItem
                      title="Misuse our brand"
                      description="Use the Shubhvika name, logo or brand artwork on your products, website, social media or advertising in a way that suggests ownership, authorisation or endorsement."
                    />

                    <ProhibitedItem
                      title="Re-label or repackage products"
                      description="Re-label, repackage or sell products supplied by us under another name in a misleading or unauthorised manner."
                    />

                    <ProhibitedItem
                      title="Modify website materials"
                      description="Modify, reproduce, adapt, reverse-engineer or create derivative works from protected website content or software without the required authorisation."
                    />

                    <ProhibitedItem
                      title="Misrepresent affiliation"
                      description="Claim to be Shubhvika or an authorised representative without valid authorisation."
                    />
                  </div>

                  <div className="mt-6 bg-red-50 border border-red-100 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <AlertTriangle size={21} className="text-red-600" />

                      <h3 className="font-bold text-red-900">
                        Unauthorised use
                      </h3>
                    </div>

                    <p className="text-sm text-red-900 leading-7">
                      Suspected unauthorised use of protected content or brand
                      materials may be reported to our team for review.
                      Appropriate action may be taken under applicable law.
                    </p>
                  </div>
                </section>

                {/* 04 COUNTERFEITS */}
                <section id="counterfeits" className="scroll-mt-28">
                  <SectionHeading
                    number="04"
                    title="Counterfeit and look-alike products"
                    icon={<AlertTriangle size={22} />}
                  />

                  <div className="bg-[#f2f8f2] border border-green-100 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <ShieldCheck size={23} className="text-[#16834b]" />

                      <h3 className="font-bold text-[#073d27]">
                        Product authenticity matters
                      </h3>
                    </div>

                    <p className="text-gray-700 leading-7">
                      Counterfeit agricultural products, seeds and spare parts
                      may create risks for farmers, crops and equipment. We take
                      reports of suspected imitation products and misleading use
                      of our business identity seriously.
                    </p>
                  </div>

                  <p className="mt-5">
                    If you come across a product that appears to imitate a
                    product or packaging sold by Shubhvika, or a
                    website or seller falsely claiming to represent our
                    business, please report it to us.
                  </p>

                  <div className="mt-6 border border-gray-200 rounded-xl p-5">
                    <h3 className="font-bold text-[#073d27] mb-3">
                      Information to include
                    </h3>

                    <ul className="space-y-3">
                      {[
                        "Product name or brand.",
                        "Website or seller details.",
                        "Product or listing URL, if available.",
                        "Photographs of the product or packaging.",
                        "A short description of why you believe it is counterfeit or misleading.",
                      ].map((item, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3 text-sm text-gray-600"
                        >
                          <CheckCircle
                            size={17}
                            className="text-[#16834b] mt-0.5 shrink-0"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <a
                      href="mailto:himaanixtrading@gmail.com?subject=Counterfeit%20Product%20Report"
                      className="inline-flex items-center gap-2 mt-5 text-sm font-bold text-[#16834b] hover:underline"
                    >
                      Report a suspected counterfeit
                      <ChevronRight size={16} />
                    </a>
                  </div>
                </section>

                {/* 05 TAKEDOWN */}
                <section id="takedown" className="scroll-mt-28">
                  <SectionHeading
                    number="05"
                    title="Reporting infringement (takedown requests)"
                    icon={<Flag size={22} />}
                  />

                  <p>
                    If you believe that content displayed on our website
                    infringes your copyright, trademark or other intellectual
                    property rights, you may submit a written notice to our
                    team.
                  </p>

                  <div className="mt-6 bg-[#073d27] rounded-2xl p-6 md:p-8 text-white">
                    <div className="flex items-center gap-3 mb-4">
                      <MessageSquareWarning
                        size={24}
                        className="text-[#a9ed78]"
                      />

                      <h3 className="text-xl font-extrabold">
                        IP Infringement Notice
                      </h3>
                    </div>

                    <p className="text-gray-300 text-sm leading-7 mb-5">
                      Send your notice by email with the subject "IP
                      infringement notice".
                    </p>

                    <a
                      href="mailto:himaanixtrading@gmail.com?subject=IP%20infringement%20notice"
                      className="inline-flex items-center gap-2 bg-[#a9ed78] text-[#073d27] px-5 py-3 rounded-lg font-bold hover:bg-white transition"
                    >
                      <Mail size={18} />
                      Send Infringement Notice
                    </a>
                  </div>

                  <h3 className="font-bold text-[#073d27] text-lg mt-7 mb-4">
                    Information required in your notice
                  </h3>

                  <div className="space-y-4">
                    <NoticeItem
                      number="01"
                      title="Your contact details"
                      description="Your name, organisation, postal address, email address and phone number."
                    />

                    <NoticeItem
                      number="02"
                      title="Proof of ownership"
                      description="A description of the work or trademark you own and evidence of ownership, such as a registration number where applicable."
                    />

                    <NoticeItem
                      number="03"
                      title="Infringing content"
                      description="The specific URL or URLs of the content you believe infringe your rights and an explanation of the alleged infringement."
                    />

                    <NoticeItem
                      number="04"
                      title="Accuracy statement"
                      description="A statement confirming that the information in your notice is accurate and that you are the owner or authorised to act on behalf of the owner."
                    />

                    <NoticeItem
                      number="05"
                      title="Signature"
                      description="Your physical or electronic signature."
                    />
                  </div>

                  <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                    <h3 className="font-bold text-[#073d27] mb-2">
                      Review and response
                    </h3>

                    <p className="text-sm text-gray-600 leading-7">
                      We aim to acknowledge infringement notices within 48
                      hours. Valid notices will be reviewed and handled under
                      applicable law and our Grievance Redressal process.
                      Depending on the circumstances, action may include
                      removing or disabling access to the reported content and
                      notifying the relevant party.
                    </p>
                  </div>

                  <div className="mt-5">
                    <Link
                      to="/grievance-redressal"
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#16834b] hover:underline"
                    >
                      View Grievance Redressal Policy
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                </section>

                {/* 06 PERMISSIONS */}
                <section id="permissions" className="scroll-mt-28">
                  <SectionHeading
                    number="06"
                    title="Asking for permission"
                    icon={<Handshake size={22} />}
                  />

                  <p>
                    Dealers, distributors, business partners and media
                    organisations who wish to use Shubhvika brand
                    assets, product photographs or other protected content may
                    request written permission.
                  </p>

                  <div className="mt-6 border border-gray-200 rounded-xl p-6">
                    <h3 className="font-bold text-[#073d27] mb-4">
                      Include these details in your request
                    </h3>

                    <div className="space-y-3">
                      <PermissionDetail
                        label="Intended use"
                        description="Explain how and why you wish to use the material."
                      />

                      <PermissionDetail
                        label="Medium"
                        description="Mention the website, social media, print or other platform."
                      />

                      <PermissionDetail
                        label="Duration"
                        description="State how long you intend to use the material."
                      />

                      <PermissionDetail
                        label="Business details"
                        description="Provide your organisation name and contact information."
                      />
                    </div>

                    <a
                      href="mailto:himaanixtrading@gmail.com?subject=Brand%20Asset%20Permission%20Request"
                      className="inline-flex items-center gap-2 mt-6 bg-[#16834b] text-white px-5 py-3 rounded-lg font-bold hover:bg-[#073d27] transition"
                    >
                      <Mail size={18} />
                      Request Permission
                    </a>
                  </div>

                  <p className="text-sm text-gray-500 mt-5 leading-7">
                    Sending a permission request does not automatically grant a
                    licence. Please wait for written approval before using the
                    requested material.
                  </p>
                </section>

                {/* RELATED POLICIES */}
                <section className="border-t border-gray-200 pt-8">
                  <h3 className="text-xl font-extrabold text-[#073d27] mb-5">
                    Related Policies
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <PolicyLink to="/terms" label="Terms & Conditions" />

                    <PolicyLink to="/disclaimer" label="Disclaimer" />

                    <PolicyLink to="/seller-policy" label="Seller Policy" />

                    <PolicyLink
                      to="/grievance-redressal"
                      label="Grievance Redressal"
                    />

                    <PolicyLink to="/privacy" label="Privacy Policy" />

                    <PolicyLink to="/cookie-policy" label="Cookie Policy" />
                  </div>
                </section>

                {/* FINAL NOTE */}
                <div className="bg-[#073d27] text-white rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Scale size={25} className="text-[#a9ed78]" />

                    <h3 className="font-extrabold text-lg">
                      Respecting Intellectual Property
                    </h3>
                  </div>

                  <p className="text-gray-300 text-sm leading-7">
                    Shubhvika respects intellectual property rights
                    and expects customers, suppliers and partners to use website
                    content and brand materials responsibly and in accordance
                    with applicable law.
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

function OwnershipCard({ icon, title, description }) {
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

function PermissionItem({ title, description }) {
    return (
        <div className="flex items-start gap-3 p-4 rounded-xl border border-gray-100 bg-[#f7faf7]">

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

function ProhibitedItem({ title, description }) {
    return (
        <div className="flex items-start gap-3 p-4 rounded-xl border border-red-100 bg-red-50">

            <Ban
                size={20}
                className="text-red-600 mt-0.5 shrink-0"
            />

            <div>
                <h3 className="font-bold text-red-900 mb-1">
                    {title}
                </h3>

                <p className="text-sm text-gray-700 leading-7">
                    {description}
                </p>
            </div>

        </div>
    );
}

function NoticeItem({ number, title, description }) {
    return (
        <div className="flex items-start gap-4">

            <div className="w-10 h-10 rounded-lg bg-[#e8f5e9] text-[#16834b] flex items-center justify-center font-extrabold text-sm shrink-0">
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

function PermissionDetail({ label, description }) {
    return (
        <div className="flex items-start gap-3">
            <CheckCircle
                size={18}
                className="text-[#16834b] mt-0.5 shrink-0"
            />

            <div>
                <p className="font-bold text-sm text-[#073d27]">
                    {label}
                </p>

                <p className="text-sm text-gray-600 leading-6">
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

function InfoIcon() {
    return <FileText size={21} className="text-[#16834b]" />;
}
