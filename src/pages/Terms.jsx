
import React from 'react';
import { Link } from 'react-router-dom';
import {
    FileText,
    ShieldCheck,
    Printer,
    ChevronRight,
    Mail,
    Phone,
    MapPin,
    Leaf,
    Scale,
    ShoppingBag,
    AlertTriangle,
} from 'lucide-react';

const sections = [
    { id: 'acceptance', title: 'Acceptance of Terms' },
    { id: 'about', title: 'About Our Business' },
    { id: 'eligibility', title: 'Eligibility and Account Registration' },
    { id: 'products', title: 'Products and Agricultural Safety' },
    { id: 'orders', title: 'Orders and Pricing' },
    { id: 'payments', title: 'Payments and Billing' },
    { id: 'shipping', title: 'Shipping and Delivery' },
    { id: 'returns', title: 'Returns, Refunds and Cancellations' },
    { id: 'intellectual-property', title: 'Intellectual Property' },
    { id: 'privacy', title: 'Privacy and Personal Data' },
    { id: 'disclaimer', title: 'Disclaimer and Limitation of Liability' },
    { id: 'prohibited', title: 'Prohibited Activities' },
    { id: 'law', title: 'Governing Law and Jurisdiction' },
    { id: 'grievance', title: 'Grievance Redressal and Contact' },
    { id: 'changes', title: 'Changes to These Terms' },
];

export default function Terms() {
    const handlePrint = () => {
        window.print();
    };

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
              <Scale size={19} />
              Legal Documentation
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Terms & <span className="text-[#a9ed78]">Conditions</span>
            </h1>

            <p className="mt-6 max-w-3xl text-gray-200 text-base md:text-lg leading-8">
              Please read these Terms and Conditions carefully before using the
              Shubhvika website, purchasing products or accessing
              our services.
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

                {/* CONTACT CARD */}
                <div className="mt-7 bg-[#073d27] rounded-xl p-5 text-white">
                  <h3 className="font-bold text-lg mb-2">Need assistance?</h3>

                  <p className="text-gray-300 text-sm mb-5">
                    Contact Shubhvika for questions about these
                    terms.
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

            {/* TERMS CONTENT */}
            <article className="lg:col-span-8">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-10 space-y-12">
                {/* INTRODUCTION */}
                <div className="bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <FileText className="text-[#16834b]" size={23} />

                    <h2 className="font-extrabold text-[#073d27]">
                      Important Notice
                    </h2>
                  </div>

                  <p className="text-sm text-gray-700 leading-7">
                    By accessing or using our website, creating an account or
                    placing an order, you agree to these Terms and Conditions.
                    If you do not agree, please discontinue using the website
                    and its services.
                  </p>
                </div>

                {/* SECTION 01 */}
                <section id="acceptance" className="scroll-mt-28">
                  <SectionHeading number="01" title="Acceptance of Terms" />

                  <p>
                    These Terms and Conditions govern your access to and use of
                    the website and services operated by{" "}
                    <strong>Shubhvika</strong>
                    ("Company", "we", "us" or "our").
                  </p>

                  <p>
                    These terms apply to all visitors, customers, farmers,
                    agricultural retailers, institutional buyers and registered
                    users.
                  </p>

                  <p>
                    By using our website, you confirm that you have read,
                    understood and agreed to comply with these terms and any
                    applicable policies referenced here.
                  </p>
                </section>

                {/* SECTION 02 */}
                <section id="about" className="scroll-mt-28">
                  <SectionHeading number="02" title="About Our Business" />

                  <p>
                    Shubhvika provides agricultural products and
                    related services through its business operations and
                    website.
                  </p>

                  <p>
                    Our product categories may include agricultural chemicals,
                    fertilizers, pesticides, plant nutrition products and other
                    agricultural supplies, subject to availability and
                    applicable regulations.
                  </p>

                  <p>
                    Product availability, descriptions and business information
                    displayed on the website may be updated from time to time.
                  </p>
                </section>

                {/* SECTION 03 */}
                <section id="eligibility" className="scroll-mt-28">
                  <SectionHeading
                    number="03"
                    title="Eligibility and Account Registration"
                  />

                  <p>
                    You must be legally capable of entering into a binding
                    agreement under applicable Indian law to use our website and
                    place orders.
                  </p>

                  <ul>
                    <li>
                      Provide accurate and complete registration information.
                    </li>

                    <li>
                      Maintain the confidentiality of your login credentials.
                    </li>

                    <li>
                      Notify us if you suspect unauthorised access to your
                      account.
                    </li>

                    <li>
                      Do not create accounts using false identities or
                      misleading information.
                    </li>
                  </ul>

                  <p>
                    You are responsible for activities carried out through your
                    account, subject to applicable law.
                  </p>
                </section>

                {/* SECTION 04 */}
                <section id="products" className="scroll-mt-28">
                  <SectionHeading
                    number="04"
                    title="Products and Agricultural Safety"
                  />

                  <p>
                    We make reasonable efforts to display accurate product
                    descriptions, specifications, packaging information and
                    images. Actual packaging or appearance may vary where
                    manufacturers make authorised changes.
                  </p>

                  <p>
                    Customers purchasing agricultural products must follow all
                    applicable product labels, instructions and safety
                    guidelines.
                  </p>

                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 my-5">
                    <div className="flex items-center gap-3 mb-3">
                      <AlertTriangle className="text-amber-600" size={22} />

                      <h3 className="font-bold text-amber-900">
                        Agricultural Safety Notice
                      </h3>
                    </div>

                    <ul className="text-sm text-amber-900">
                      <li>
                        Follow the recommended dosage and approved crop usage
                        shown on the product label.
                      </li>

                      <li>
                        Wear appropriate protective clothing, gloves and masks
                        wherever instructed.
                      </li>

                      <li>
                        Store products safely and away from children, animals
                        and food items.
                      </li>

                      <li>
                        Do not mix products unless such mixing is expressly
                        permitted by the product instructions.
                      </li>

                      <li>
                        Follow applicable agricultural and environmental
                        regulations.
                      </li>
                    </ul>
                  </div>

                  <p>
                    Customers must use products only for their intended and
                    legally permitted purposes. We are not responsible for
                    misuse, unauthorised application or failure to follow
                    product instructions, subject to applicable law.
                  </p>
                </section>

                {/* SECTION 05 */}
                <section id="orders" className="scroll-mt-28">
                  <SectionHeading number="05" title="Orders and Pricing" />

                  <p>
                    Customers may place orders through the website by selecting
                    available products and providing the required delivery
                    information.
                  </p>

                  <ul>
                    <li>
                      Orders are subject to product availability and
                      confirmation.
                    </li>

                    <li>
                      Product prices are displayed in Indian Rupees (INR),
                      unless stated otherwise.
                    </li>

                    <li>
                      Applicable taxes and delivery charges may be added during
                      checkout.
                    </li>

                    <li>
                      We reserve the right to correct genuine pricing or listing
                      errors.
                    </li>

                    <li>
                      An order may be cancelled or declined where permitted by
                      applicable law, including suspected fraud or stock
                      unavailability.
                    </li>
                  </ul>

                  <p>
                    An order confirmation does not necessarily mean that
                    dispatch has taken place. Dispatch and delivery information
                    will be communicated through available order updates.
                  </p>
                </section>

                {/* SECTION 06 */}
                <section id="payments" className="scroll-mt-28">
                  <SectionHeading number="06" title="Payments and Billing" />

                  <p>
                    Payments must be made using the payment methods made
                    available during checkout.
                  </p>

                  <ul>
                    <li>
                      Payment processing may be handled by third-party payment
                      service providers.
                    </li>

                    <li>
                      Payment confirmation is subject to verification by the
                      payment provider.
                    </li>

                    <li>
                      Customers should retain their order ID and payment
                      reference for future communication.
                    </li>

                    <li>
                      Applicable invoices and tax information will be provided
                      in accordance with relevant requirements.
                    </li>
                  </ul>

                  <p>
                    Customers should never share their UPI PIN, banking
                    password, OTP or card security information with anyone
                    claiming to represent us.
                  </p>
                </section>

                {/* SECTION 07 */}
                <section id="shipping" className="scroll-mt-28">
                  <SectionHeading number="07" title="Shipping and Delivery" />

                  <p>
                    We aim to process and dispatch confirmed orders within the
                    applicable processing timelines. Delivery timelines may
                    depend on product availability, destination, courier
                    operations and other circumstances.
                  </p>

                  <ul>
                    <li>
                      Customers must provide accurate delivery addresses and
                      contact details.
                    </li>

                    <li>
                      Delivery may be handled by third-party courier or
                      transportation partners.
                    </li>

                    <li>
                      Customers may use available shipment tracking facilities
                      to check order progress.
                    </li>

                    <li>
                      Delays caused by transport disruptions, weather,
                      regulatory restrictions or circumstances outside our
                      reasonable control may affect delivery.
                    </li>
                  </ul>

                  <p>
                    For further details, refer to our Shipping Policy, when
                    available on the website.
                  </p>
                </section>

                {/* SECTION 08 */}
                <section id="returns" className="scroll-mt-28">
                  <SectionHeading
                    number="08"
                    title="Returns, Refunds and Cancellations"
                  />

                  <p>
                    Return, replacement, cancellation and refund requests are
                    subject to the applicable product category, order status and
                    our return and refund policy.
                  </p>

                  <ul>
                    <li>
                      Customers should report damaged, defective or incorrect
                      products within the applicable reporting period.
                    </li>

                    <li>
                      Supporting photographs, order information or other
                      reasonable evidence may be requested.
                    </li>

                    <li>
                      Refunds, where approved, will be processed through the
                      applicable payment method or another permitted method.
                    </li>

                    <li>
                      Certain products may have specific return restrictions due
                      to their nature or applicable regulations.
                    </li>
                  </ul>

                  <p>
                    Please refer to our Return & Refund Policy for the
                    applicable conditions and process.
                  </p>
                </section>

                {/* SECTION 09 */}
                <section id="intellectual-property" className="scroll-mt-28">
                  <SectionHeading number="09" title="Intellectual Property" />

                  <p>
                    Website content, including text, graphics, logos,
                    photographs, product descriptions, designs, software and
                    other materials, may be owned by or licensed to SAMRIDDHI
                    ENTERPRISES and may be protected under applicable
                    intellectual property laws.
                  </p>

                  <p>You may not, without prior written permission:</p>

                  <ul>
                    <li>
                      Copy, reproduce or distribute protected website content
                      for commercial purposes.
                    </li>

                    <li>
                      Use our company name, logo or branding in a misleading or
                      unauthorised manner.
                    </li>

                    <li>
                      Modify, reverse engineer or misuse website software.
                    </li>

                    <li>
                      Repackage, relabel or misrepresent products in a way that
                      infringes rights or violates applicable law.
                    </li>
                  </ul>
                </section>

                {/* SECTION 10 */}
                <section id="privacy" className="scroll-mt-28">
                  <SectionHeading
                    number="10"
                    title="Privacy and Personal Data"
                  />

                  <p>
                    We may collect and process personal information to manage
                    accounts, fulfil orders, provide support, process payments
                    and maintain website security.
                  </p>

                  <p>
                    Our handling of personal data is explained in our Privacy
                    Policy and is subject to applicable data protection laws,
                    including the Digital Personal Data Protection Act, 2023,
                    where applicable.
                  </p>

                  <p>
                    Please read our
                    <Link
                      to="/privacy"
                      className="text-[#16834b] font-bold hover:underline mx-1"
                    >
                      Privacy Policy
                    </Link>
                    for details about data collection, processing, sharing and
                    your privacy rights.
                  </p>
                </section>

                {/* SECTION 11 */}
                <section id="disclaimer" className="scroll-mt-28">
                  <SectionHeading
                    number="11"
                    title="Disclaimer and Limitation of Liability"
                  />

                  <h3 className="font-bold text-gray-800 mb-3">
                    Product and Agricultural Disclaimer
                  </h3>

                  <p>
                    Agricultural results may depend on factors such as soil
                    conditions, weather, crop variety, pest resistance, storage,
                    application timing and farming practices.
                  </p>

                  <p>
                    We do not guarantee any specific crop yield, financial
                    return or agricultural outcome from the use of a product.
                  </p>

                  <h3 className="font-bold text-gray-800 mt-6 mb-3">
                    Website Availability
                  </h3>

                  <p>
                    We make reasonable efforts to keep our website accessible
                    and functioning. However, uninterrupted or error-free
                    availability cannot be guaranteed.
                  </p>

                  <h3 className="font-bold text-gray-800 mt-6 mb-3">
                    Limitation of Liability
                  </h3>

                  <p>
                    To the extent permitted by applicable law, SAMRIDDHI
                    ENTERPRISES shall not be liable for indirect or
                    consequential losses arising from the use of the website or
                    products.
                  </p>

                  <p>
                    Nothing in these terms excludes or limits liability that
                    cannot legally be excluded or limited under applicable
                    Indian law.
                  </p>
                </section>

                {/* SECTION 12 */}
                <section id="prohibited" className="scroll-mt-28">
                  <SectionHeading number="12" title="Prohibited Activities" />

                  <p>You agree not to:</p>

                  <ul>
                    <li>
                      Use the website for unlawful activities or fraudulent
                      transactions.
                    </li>

                    <li>
                      Provide false, misleading or inaccurate information.
                    </li>

                    <li>
                      Attempt to gain unauthorised access to website systems or
                      customer accounts.
                    </li>

                    <li>Upload malicious software, viruses or harmful code.</li>

                    <li>
                      Interfere with website functionality or misuse its
                      services.
                    </li>

                    <li>
                      Purchase or use products in violation of applicable laws
                      or product restrictions.
                    </li>
                  </ul>
                </section>

                {/* SECTION 13 */}
                <section id="law" className="scroll-mt-28">
                  <SectionHeading
                    number="13"
                    title="Governing Law and Jurisdiction"
                  />

                  <p>
                    These Terms and Conditions shall be governed by and
                    interpreted in accordance with the laws of India.
                  </p>

                  <p>
                    Subject to applicable law and mandatory jurisdiction
                    requirements, disputes arising from these terms shall be
                    submitted to the competent courts having jurisdiction over
                    the relevant business location.
                  </p>
                </section>

                {/* SECTION 14 */}
                <section id="grievance" className="scroll-mt-28">
                  <SectionHeading
                    number="14"
                    title="Grievance Redressal and Contact"
                  />

                  <p>
                    If you have questions, complaints or concerns regarding
                    these Terms and Conditions, our products or services, please
                    contact us using the details below.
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
                        label="Rajasthan Business Address"
                        value="Shop No. SS-53, Rajdhani Krishi Mandi, Sikar Road, Kukar Kheda, Jaipur, Rajasthan – 302013"
                        icon={<MapPin size={19} />}
                      />

                      <ContactDetail
                        label="Delhi Business Address"
                        value="Ground Floor, 6670, Balmiki Mandir, Nabi Karim Road, Nabi Karim, New Delhi, Central Delhi – 110055"
                        icon={<MapPin size={19} />}
                      />
                    </div>

                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 mt-6 bg-[#073d27] text-white px-5 py-3 rounded-lg text-sm font-bold hover:bg-[#16834b] transition"
                    >
                      Contact Our Team
                      <ChevronRight size={17} />
                    </Link>
                  </div>
                </section>

                {/* SECTION 15 */}
                <section id="changes" className="scroll-mt-28">
                  <SectionHeading number="15" title="Changes to These Terms" />

                  <p>
                    We may update these Terms and Conditions from time to time
                    to reflect changes in our business operations, services,
                    website features or applicable laws.
                  </p>

                  <p>
                    The latest revision date will be displayed at the top of
                    this page. Continued use of our website after updated terms
                    are published will be subject to applicable legal
                    requirements.
                  </p>
                </section>

                {/* RELATED POLICIES */}
                <section className="border-t border-gray-200 pt-8">
                  <h3 className="text-xl font-extrabold text-[#073d27] mb-5">
                    Related Policies
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <PolicyLink to="/terms" label="Terms & Conditions" />

                    <PolicyLink to="/privacy" label="Privacy Policy" />

                    <PolicyLink to="/shipping-policy" label="Shipping Policy" />

                    <PolicyLink
                      to="/return-refund-policy"
                      label="Return & Refund Policy"
                    />

                    <PolicyLink
                      to="/grievance-redressal"
                      label="Grievance Redressal"
                    />

                    <PolicyLink to="/contact" label="Contact Us" />
                  </div>
                </section>

                {/* FINAL NOTE */}
                <div className="bg-[#073d27] text-white rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <ShieldCheck className="text-[#a9ed78]" size={26} />

                    <h3 className="text-lg font-bold">
                      Thank You for Choosing Us
                    </h3>
                  </div>

                  <p className="text-gray-300 text-sm leading-7">
                    Shubhvika appreciates your trust. We aim to
                    provide dependable agricultural products and responsible
                    customer service while maintaining transparent business
                    practices.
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
