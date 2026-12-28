
import React from 'react';
import { Link } from 'react-router-dom';
import {
    ShieldCheck,
    Printer,
    Phone,
    Mail,
    Clock,
    AlertTriangle,
    FileText,
    Leaf,
    ExternalLink,
    ChevronRight,
    Scale,
    Image,
    Globe,
    Sprout,
} from 'lucide-react';

const sections = [
    { id: 'general', title: 'General' },
    { id: 'products', title: 'Product descriptions and images' },
    { id: 'no-advice', title: 'No agronomic, legal or medical advice' },
    { id: 'results', title: 'No guarantee of results' },
    { id: 'external', title: 'External links and third-party services' },
    { id: 'availability', title: 'Website availability' },
    { id: 'liability', title: 'Limitation of liability' },
    { id: 'contact', title: 'Contact' },
];

export default function Disclaimer() {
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
              <Scale size={19} />
              Legal Documentation
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              <span className="text-[#a9ed78]">Disclaimer</span>
            </h1>

            <p className="mt-6 max-w-3xl text-gray-200 text-base md:text-lg leading-8">
              What the information on the Shubhvika marketplace is —
              and is not — and the limits of our responsibility for it.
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
                    Questions about this disclaimer?
                  </h3>

                  <p className="text-gray-300 text-sm mb-5">
                    Contact our customer support team if you need clarification
                    about information on our website.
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

            {/* DISCLAIMER CONTENT */}
            <article className="lg:col-span-8">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-10 space-y-12">
                {/* SECTION 01 */}
                <section id="general" className="scroll-mt-28">
                  <SectionHeading number="01" title="General" />

                  <p>
                    The information on the Shubhvika website is
                    published in good faith and for general informational
                    purposes.
                  </p>

                  <p>
                    We make reasonable efforts to keep product listings, website
                    content and business information accurate and current.
                    However, we do not guarantee that all information will
                    always be complete, accurate or up to date.
                  </p>

                  <p>
                    Website content, product information and services may be
                    updated, modified or removed from time to time, subject to
                    applicable law.
                  </p>

                  <div className="mt-5 bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <ShieldCheck size={22} className="text-[#16834b]" />

                      <h3 className="font-bold text-[#073d27]">
                        Important Information
                      </h3>
                    </div>

                    <p className="text-sm text-gray-600 leading-7">
                      Customers should verify important product details,
                      instructions and specifications before making a purchase
                      or using an agricultural product.
                    </p>
                  </div>
                </section>

                {/* SECTION 02 */}
                <section id="products" className="scroll-mt-28">
                  <SectionHeading
                    number="02"
                    title="Product descriptions and images"
                  />

                  <p>
                    We aim to provide useful and accurate product information.
                    However, some product details and images may be supplied by
                    manufacturers or distributors.
                  </p>

                  <div className="space-y-4 mt-6">
                    <DisclaimerCard
                      icon={<FileText size={22} />}
                      title="Product Information"
                      description="Product names, ingredients, formulations, specifications and pack sizes should be verified against the manufacturer's label and official product documentation."
                    />

                    <DisclaimerCard
                      icon={<Image size={22} />}
                      title="Product Images"
                      description="Images displayed on product pages are indicative. Packaging designs, colours and labels may change due to manufacturer updates."
                    />

                    <DisclaimerCard
                      icon={<ShieldCheck size={22} />}
                      title="Ratings and Reviews"
                      description="Ratings and reviews reflect information available on the website at the time of display. They are not a guarantee of product quality or agricultural performance."
                    />

                    <DisclaimerCard
                      icon={<ShoppingBagIcon />}
                      title="Stock and Pricing"
                      description="Product prices and availability may change. Orders are subject to availability, payment verification and acceptance under our Terms & Conditions."
                    />
                  </div>

                  <p className="mt-5">
                    Please refer to our
                    <Link
                      to="/terms"
                      className="text-[#16834b] font-bold mx-1 hover:underline"
                    >
                      Terms & Conditions
                    </Link>
                    for further information about product listings and order
                    confirmation.
                  </p>
                </section>

                {/* SECTION 03 */}
                <section id="no-advice" className="scroll-mt-28">
                  <SectionHeading
                    number="03"
                    title="No agronomic, legal or medical advice"
                  />

                  <p>
                    Information on our website, including product descriptions,
                    category pages, search results, FAQs and customer support
                    communications, is provided for general informational
                    purposes.
                  </p>

                  <p>
                    Website content should not be treated as a substitute for
                    professional agricultural advice or field-specific
                    recommendations.
                  </p>

                  <div className="mt-5 bg-amber-50 border border-amber-200 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <AlertTriangle size={22} className="text-amber-600" />

                      <h3 className="font-bold text-amber-900">
                        Agricultural Safety Notice
                      </h3>
                    </div>

                    <p className="text-sm text-amber-900 leading-7">
                      Always follow the instructions, approved crop usage,
                      dosage, precautions and safety information printed on the
                      manufacturer's product label or manual.
                    </p>
                  </div>

                  <ul className="mt-5">
                    <li>
                      Consult a qualified agronomist for field-specific crop
                      advice.
                    </li>

                    <li>
                      Follow the manufacturer's instructions for agricultural
                      products and equipment.
                    </li>

                    <li>
                      Check applicable local agricultural regulations before
                      purchasing or using restricted products.
                    </li>
                  </ul>

                  <p>
                    Nothing on this website constitutes medical, legal,
                    financial or professional advice.
                  </p>
                </section>

                {/* SECTION 04 */}
                <section id="results" className="scroll-mt-28">
                  <SectionHeading number="04" title="No guarantee of results" />

                  <p>
                    Agricultural outcomes may vary depending on several factors
                    beyond our control, including:
                  </p>

                  <ul>
                    <li>Correct identification of pests and diseases.</li>

                    <li>Crop variety and growth conditions.</li>

                    <li>Product dosage and application timing.</li>

                    <li>Weather, rainfall, temperature and humidity.</li>

                    <li>Soil quality and environmental conditions.</li>

                    <li>Pest resistance and farming practices.</li>
                  </ul>

                  <p>
                    Shubhvika does not guarantee any specific level
                    of pest control, disease prevention, crop growth,
                    agricultural productivity or yield from the use of products.
                  </p>

                  <div className="mt-5 bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <Sprout size={22} className="text-[#16834b]" />

                      <h3 className="font-bold text-[#073d27]">
                        Every Farm Is Different
                      </h3>
                    </div>

                    <p className="text-sm text-gray-600 leading-7">
                      Product suitability and agricultural results depend on the
                      crop, location, conditions and correct product
                      application.
                    </p>
                  </div>
                </section>

                {/* SECTION 05 */}
                <section id="external" className="scroll-mt-28">
                  <SectionHeading
                    number="05"
                    title="External links and third-party services"
                  />

                  <p>
                    Our website may contain links to third-party websites,
                    applications or services, including payment gateways, UPI
                    applications, courier tracking pages and other external
                    platforms.
                  </p>

                  <p>
                    These external services are operated independently and may
                    have their own terms, conditions and privacy policies.
                  </p>

                  <ul>
                    <li>
                      We do not control the content or policies of independent
                      third-party websites.
                    </li>

                    <li>
                      External services may experience interruptions or
                      technical issues.
                    </li>

                    <li>
                      Customers should review the relevant third-party terms and
                      privacy policies before using those services.
                    </li>
                  </ul>

                  <p>
                    Links to third-party services do not necessarily imply
                    endorsement by Shubhvika.
                  </p>
                </section>

                {/* SECTION 06 */}
                <section id="availability" className="scroll-mt-28">
                  <SectionHeading number="06" title="Website availability" />

                  <p>
                    We make reasonable efforts to maintain website availability
                    and functionality. However, uninterrupted, continuous or
                    error-free access cannot be guaranteed.
                  </p>

                  <p>The website may occasionally become unavailable due to:</p>

                  <ul>
                    <li>Scheduled maintenance or system updates.</li>

                    <li>Server or hosting provider issues.</li>

                    <li>Internet or network interruptions.</li>

                    <li>Cybersecurity incidents or technical failures.</li>

                    <li>Events beyond our reasonable control.</li>
                  </ul>

                  <p>
                    We will take reasonable steps to restore services when
                    interruptions occur.
                  </p>
                </section>

                {/* SECTION 07 */}
                <section id="liability" className="scroll-mt-28">
                  <SectionHeading number="07" title="Limitation of liability" />

                  <p>
                    To the extent permitted by applicable Indian law, SAMRIDDHI
                    ENTERPRISES shall not be responsible for losses arising
                    solely from reliance on general website information,
                    unauthorised use of products or temporary website
                    interruptions.
                  </p>

                  <p>
                    Customers are responsible for following product labels,
                    manufacturer instructions and applicable safety
                    requirements.
                  </p>

                  <div className="mt-5 bg-amber-50 border border-amber-200 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <Scale size={22} className="text-amber-600" />

                      <h3 className="font-bold text-amber-900">
                        Your Legal Rights
                      </h3>
                    </div>

                    <p className="text-sm text-amber-900 leading-7">
                      Nothing in this disclaimer excludes, restricts or limits
                      any consumer rights, statutory protections or liability
                      that cannot legally be excluded or limited under
                      applicable Indian law, including the Consumer Protection
                      Act, 2019.
                    </p>
                  </div>

                  <p className="mt-5">
                    For additional information, please read our Terms &
                    Conditions.
                  </p>

                  <Link
                    to="/terms"
                    className="inline-flex items-center gap-2 mt-3 text-[#16834b] font-bold text-sm hover:underline"
                  >
                    Read Terms & Conditions
                    <ChevronRight size={16} />
                  </Link>
                </section>

                {/* SECTION 08 */}
                <section id="contact" className="scroll-mt-28">
                  <SectionHeading number="08" title="Contact" />

                  <p>
                    If you have any questions or concerns regarding this
                    Disclaimer or information published on our website, please
                    contact Shubhvika.
                  </p>

                  <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-6">
                    <h3 className="text-xl font-extrabold text-[#073d27] mb-5">
                      Shubhvika
                    </h3>

                    <div className="space-y-5">
                      <ContactDetail
                        label="Email"
                        value="himaanixtrading@gmail.com"
                        icon={<Mail size={19} />}
                        href="mailto:himaanixtrading@gmail.com"
                      />

                      <ContactDetail
                        label="Phone"
                        value="+91 8954176451"
                        icon={<Phone size={19} />}
                        href="tel:+919650300157"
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
                      Contact Us
                      <ChevronRight size={17} />
                    </Link>

                    <Link
                      to="/grievance-redressal"
                      className="inline-flex items-center gap-2 mt-4 ml-5 text-[#16834b] text-sm font-bold hover:underline"
                    >
                      Grievance Redressal
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                </section>

                {/* RELATED POLICIES */}
                <section className="border-t border-gray-200 pt-8">
                  <h3 className="text-xl font-extrabold text-[#073d27] mb-5">
                    Related Policies
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <PolicyLink to="/terms" label="Terms & Conditions" />

                    <PolicyLink
                      to="/return-refund-policy"
                      label="Return & Refund Policy"
                    />

                    <PolicyLink to="/privacy" label="Privacy Policy" />

                    <PolicyLink to="/shipping-policy" label="Shipping Policy" />

                    <PolicyLink
                      to="/cancellation-policy"
                      label="Cancellation Policy"
                    />

                    <PolicyLink
                      to="/grievance-redressal"
                      label="Grievance Redressal"
                    />
                  </div>
                </section>

                {/* FINAL CARD */}
                <div className="bg-[#073d27] text-white rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <ShieldCheck className="text-[#a9ed78]" size={26} />

                    <h3 className="text-lg font-bold">
                      Transparency and Responsibility
                    </h3>
                  </div>

                  <p className="text-gray-300 text-sm leading-7">
                    Shubhvika aims to provide clear product
                    information, responsible customer communication and
                    transparent business practices.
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

function DisclaimerCard({ icon, title, description }) {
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

function ShoppingBagIcon() {
    return <FileText size={22} />;
}
