
import React from 'react';
import { Link } from 'react-router-dom';
import {
    ShieldCheck,
    Printer,
    Mail,
    Phone,
    MapPin,
    FileText,
    ChevronRight,
    Lock,
    UserCheck,
    Database,
    Cookie,
    Scale,
} from 'lucide-react';

const sections = [
    { id: 'scope', title: 'Who we are and what this policy covers' },
    { id: 'data-we-collect', title: 'Personal data we collect' },
    { id: 'purpose', title: 'Why we use your data' },
    { id: 'consent', title: 'Consent and how to withdraw it' },
    { id: 'sharing', title: 'Who we share data with' },
    { id: 'retention', title: 'How long we keep data' },
    { id: 'rights', title: 'Your rights as a Data Principal' },
    { id: 'security', title: 'How we protect your data' },
    { id: 'cookies', title: 'Cookies and local storage' },
    { id: 'grievance', title: 'Grievance Officer' },
    { id: 'changes', title: 'Changes to this policy' },
];

export default function Privacy() {
    const handlePrint = () => {
        window.print();
    };

    return (
      <main className="bg-[#f7faf7] min-h-screen">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#073d27] text-white py-20 md:py-28">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full border-[40px] border-white" />
            <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full border-[40px] border-white" />
          </div>

          <div className="relative max-w-7xl mx-auto px-5 md:px-8">
            <div className="flex items-center gap-2 text-[#a9ed78] text-sm font-bold uppercase tracking-[3px] mb-5">
              <ShieldCheck size={18} />
              Privacy & Data Protection
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Privacy <span className="text-[#a9ed78]">Policy</span>
            </h1>

            <p className="mt-6 max-w-3xl text-gray-200 text-base md:text-lg leading-8">
              How Shubhvika collects, uses and protects your
              personal data, with reference to India's Digital Personal Data
              Protection Act, 2023.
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
              <div className="bg-white rounded-2xl border border-gray-200 p-6 lg:sticky lg:top-24 shadow-sm">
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
                  <h3 className="font-bold text-lg mb-2">
                    Questions about this policy?
                  </h3>

                  <p className="text-gray-300 text-sm mb-5">
                    Contact our support team for privacy-related questions and
                    requests.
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
                <section id="scope" className="scroll-mt-28">
                  <SectionHeading
                    number="01"
                    title="Who we are and what this policy covers"
                  />

                  <p>
                    This Privacy Policy explains how{" "}
                    <strong>Shubhvika</strong>
                    ("Shubhvika", "we", "us" or "our") collects,
                    uses, shares and protects personal data when you visit our
                    website, browse our products, place an order or contact us.
                  </p>

                  <p>
                    This policy describes our intended approach to handling
                    personal data under India's Digital Personal Data Protection
                    Act, 2023 ("DPDP Act") and applicable rules.
                  </p>

                  <p>
                    It applies to farmers, agricultural retailers, institutional
                    buyers, customers and other visitors to our website. It does
                    not cover third-party websites or applications linked from
                    our pages, which have their own privacy policies.
                  </p>
                </section>

                {/* SECTION 02 */}
                <section id="data-we-collect" className="scroll-mt-28">
                  <SectionHeading
                    number="02"
                    title="Personal data we collect"
                  />

                  <p>
                    We may collect personal data that is reasonably required to
                    operate our website, process orders and provide customer
                    support.
                  </p>

                  <div className="overflow-x-auto mt-5">
                    <table className="w-full min-w-[550px] text-sm border-collapse">
                      <thead>
                        <tr className="bg-[#073d27] text-white">
                          <th className="p-4 text-left rounded-tl-lg">When</th>
                          <th className="p-4 text-left rounded-tr-lg">
                            What we may collect
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-gray-200">
                        <tr>
                          <td className="p-4 font-bold text-gray-800">
                            Placing an order
                          </td>
                          <td className="p-4 text-gray-600">
                            First and last name, delivery address, city, state,
                            PIN code, mobile number, email address and order
                            notes.
                          </td>
                        </tr>

                        <tr>
                          <td className="p-4 font-bold text-gray-800">
                            Paying for an order
                          </td>
                          <td className="p-4 text-gray-600">
                            Order ID, order amount, payment status and
                            transaction reference. Payment details are handled
                            by the applicable payment provider.
                          </td>
                        </tr>

                        <tr>
                          <td className="p-4 font-bold text-gray-800">
                            Contacting us
                          </td>
                          <td className="p-4 text-gray-600">
                            Name, email, mobile number, company name and the
                            message you send to us.
                          </td>
                        </tr>

                        <tr>
                          <td className="p-4 font-bold text-gray-800">
                            Browsing our website
                          </td>
                          <td className="p-4 text-gray-600">
                            Technical information such as IP address, browser
                            type, requested pages and request timestamps.
                            Browser storage may also be used for cart and
                            preference information.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <p className="mt-5">
                    We do not intentionally request sensitive personal data
                    unless it is necessary and permitted by applicable law. We
                    do not knowingly collect personal data from children under
                    18 without the required legal safeguards and consent.
                  </p>
                </section>

                {/* SECTION 03 */}
                <section id="purpose" className="scroll-mt-28">
                  <SectionHeading
                    number="03"
                    title="Why we use your data (purpose and lawful basis)"
                  />

                  <p>
                    We process personal data for specified purposes, with
                    consent or another lawful basis permitted under applicable
                    law.
                  </p>

                  <ul>
                    <li>
                      <strong>Fulfilling orders:</strong> Creating orders,
                      processing payments, packing, dispatching and delivering
                      products, and issuing invoices.
                    </li>

                    <li>
                      <strong>Customer support:</strong> Answering queries and
                      handling damaged or incorrect products, cancellations and
                      refunds.
                    </li>

                    <li>
                      <strong>Legal compliance:</strong> Maintaining business,
                      tax and transaction records and responding to lawful
                      requests from authorities.
                    </li>

                    <li>
                      <strong>Safety and security:</strong>
                      Preventing fraud, misuse and unauthorised access to our
                      website.
                    </li>

                    <li>
                      <strong>Communications:</strong> Sending order, payment
                      and delivery updates. Marketing communications will be
                      sent subject to applicable consent requirements.
                    </li>
                  </ul>

                  <p>
                    We do not sell personal data. We do not intentionally use
                    personal data for automated profiling or targeted
                    advertising unless this policy is updated to explain such
                    processing.
                  </p>
                </section>

                {/* SECTION 04 */}
                <section id="consent" className="scroll-mt-28">
                  <SectionHeading
                    number="04"
                    title="Consent and how to withdraw it"
                  />

                  <p>
                    Where consent is the basis for processing, we aim to obtain
                    free, specific, informed, unconditional and unambiguous
                    consent through a clear affirmative action.
                  </p>

                  <p>You may withdraw consent by writing to:</p>

                  <p>
                    <a
                      href="mailto:himaanixtrading@gmail.com"
                      className="text-[#16834b] font-bold hover:underline"
                    >
                      shubhvikatrading@gmail.com                    </a>
                  </p>

                  <p>
                    Withdrawal does not affect processing already lawfully
                    carried out. We may still retain certain records where
                    required by applicable law.
                  </p>

                  <p>
                    If withdrawal prevents us from completing an order, we will
                    inform you and handle the matter in accordance with our
                    applicable return and refund policy.
                  </p>
                </section>

                {/* SECTION 05 */}
                <section id="sharing" className="scroll-mt-28">
                  <SectionHeading number="05" title="Who we share data with" />

                  <p>
                    We may share relevant personal data with service providers
                    and authorities where necessary to provide our services or
                    meet legal obligations.
                  </p>

                  <ul>
                    <li>
                      <strong>Payment partners:</strong> To initiate and verify
                      payments. The applicable payment provider processes
                      payment information under its own privacy policy.
                    </li>

                    <li>
                      <strong>Courier and transport partners:</strong>
                      Customer name, delivery address and contact number for
                      shipment delivery.
                    </li>

                    <li>
                      <strong>Hosting and infrastructure providers:</strong>
                      To operate our website, database and business systems.
                    </li>

                    <li>
                      <strong>Government authorities:</strong>
                      Where disclosure is required by law, court order or a
                      competent regulator.
                    </li>
                  </ul>

                  <p>
                    We do not authorise service providers to use customer
                    personal data for their own unrelated marketing purposes.
                  </p>
                </section>

                {/* SECTION 06 */}
                <section id="retention" className="scroll-mt-28">
                  <SectionHeading number="06" title="How long we keep data" />

                  <p>
                    We retain personal data only for as long as necessary for
                    the purpose for which it was collected or as required by
                    applicable law.
                  </p>

                  <ul>
                    <li>
                      <strong>Order, invoice and payment records:</strong>
                      Retained for the period required under applicable tax and
                      business laws.
                    </li>

                    <li>
                      <strong>Support correspondence:</strong>
                      Retained for a reasonable period to handle follow-ups,
                      complaints and disputes.
                    </li>

                    <li>
                      <strong>Server logs:</strong>
                      Retained as necessary for security, operational and legal
                      purposes.
                    </li>

                    <li>
                      <strong>Browser storage:</strong>
                      Cart, wishlist and preference data may remain on your
                      device until cleared by you or removed by the website.
                    </li>
                  </ul>

                  <p>
                    When personal data is no longer required and no legal
                    retention obligation applies, we will take appropriate steps
                    to erase or anonymise it.
                  </p>
                </section>

                {/* SECTION 07 */}
                <section id="rights" className="scroll-mt-28">
                  <SectionHeading
                    number="07"
                    title="Your rights as a Data Principal"
                  />

                  <p>
                    Subject to applicable law, you may have the following
                    rights:
                  </p>

                  <ul>
                    <li>
                      <strong>Access:</strong> Request a summary of personal
                      data being processed and information about its processing.
                    </li>

                    <li>
                      <strong>Correction:</strong> Request correction,
                      completion or updating of inaccurate or outdated data.
                    </li>

                    <li>
                      <strong>Erasure:</strong> Request erasure of personal data
                      where retention is no longer necessary, subject to legal
                      requirements.
                    </li>

                    <li>
                      <strong>Grievance redressal:</strong>
                      Raise a complaint with our Grievance Officer.
                    </li>

                    <li>
                      <strong>Nomination:</strong> Nominate another person to
                      exercise your rights in accordance with applicable law.
                    </li>
                  </ul>

                  <p>To exercise your rights, email:</p>

                  <p>
                    <a
                      href="mailto:himaanixtrading@gmail.com"
                      className="text-[#16834b] font-bold hover:underline"
                    >
                      shubhvikatrading@gmail.com                    </a>
                  </p>

                  <p>
                    Please include your order ID where relevant. We may request
                    reasonable information to verify your identity.
                  </p>
                </section>

                {/* SECTION 08 */}
                <section id="security" className="scroll-mt-28">
                  <SectionHeading
                    number="08"
                    title="How we protect your data"
                  />

                  <p>
                    We take reasonable technical and organisational measures
                    designed to protect personal data against unauthorised
                    access, disclosure, alteration, loss or misuse.
                  </p>

                  <ul>
                    <li>
                      Access to customer information is restricted to authorised
                      personnel.
                    </li>

                    <li>
                      We use appropriate safeguards for website and database
                      access.
                    </li>

                    <li>
                      Payment information is handled through the payment
                      services actually integrated with our website.
                    </li>

                    <li>
                      We will handle personal data breaches and required
                      notifications in accordance with applicable law.
                    </li>
                  </ul>
                </section>

                {/* SECTION 09 */}
                <section id="cookies" className="scroll-mt-28">
                  <SectionHeading
                    number="09"
                    title="Cookies and local storage"
                  />

                  <p>
                    Our website may use cookies and browser local storage to
                    support essential website functions and improve your
                    browsing experience.
                  </p>

                  <p>
                    This may include remembering cart information, recently
                    viewed products, wishlist preferences and delivery
                    information, depending on the features enabled on the
                    website.
                  </p>

                  <p>
                    You can manage or clear browser storage through your browser
                    settings. Clearing storage may affect certain website
                    features.
                  </p>

                  <p>
                    Any analytics or additional tracking technologies, if used,
                    should be disclosed in the applicable cookie information.
                  </p>
                </section>

                {/* SECTION 10 */}
                <section id="grievance" className="scroll-mt-28">
                  <SectionHeading number="10" title="Grievance Officer" />

                  <p>
                    If you have questions, concerns or complaints about the
                    processing of your personal data, you may contact our
                    Grievance Officer.
                  </p>

                  <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-6">
                    <h3 className="text-xl font-extrabold text-[#073d27] mb-5">
                      Grievance Officer Details
                    </h3>

                    <div className="space-y-5">
                     

                      <ContactDetail
                        label="Designation"
                        value="Grievance Officer, Shubhvika"
                        icon={<FileText size={19} />}
                      />

                      <ContactDetail
                        label="Email"
                        value="ct.ashok@suryaenter.in"
                        icon={<Mail size={19} />}
                        href="mailto:ct.ashok@suryaenter.in"
                      />

                      <ContactDetail
                        label="Phone"
                        value="+91 8954176451 (Mon–Sat, 9:00 AM – 6:00 PM)"
                        icon={<Phone size={19} />}
                        href="tel:+919650300157"
                      />

                      <ContactDetail
                        label="Address"
                        value="Shop No. SS-53, Rajdhani Krishi Mandi, Sikar Road, Kukar Kheda, Jaipur, Rajasthan – 302013"
                        icon={<MapPin size={19} />}
                      />
                    </div>
                  </div>

                  <p className="mt-5">
                    If you are not satisfied with the resolution of your
                    grievance, you may exercise the remedies available under
                    applicable data protection law.
                  </p>
                </section>

                {/* SECTION 11 */}
                <section id="changes" className="scroll-mt-28">
                  <SectionHeading number="11" title="Changes to this policy" />

                  <p>
                    We may update this Privacy Policy from time to time to
                    reflect changes in our business practices, website features
                    or applicable laws.
                  </p>

                  <p>
                    The "Last updated" date at the top of this page indicates
                    when this policy was most recently revised. Material changes
                    may be highlighted on our website.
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

                {/* FOOTER NOTE */}
                <div className="bg-[#073d27] text-white rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <ShieldCheck className="text-[#a9ed78]" size={26} />

                    <h3 className="text-lg font-bold">Your Privacy Matters</h3>
                  </div>

                  <p className="text-gray-300 text-sm leading-7">
                    Shubhvika is committed to handling customer
                    information responsibly and protecting the privacy of
                    farmers, retailers and customers who use our website.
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
