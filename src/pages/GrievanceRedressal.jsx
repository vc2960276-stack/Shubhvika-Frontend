
import React from 'react';
import { Link } from 'react-router-dom';
import {
    ShieldCheck,
    Printer,
    Phone,
    Mail,
    MapPin,
    Clock,
    UserCheck,
    FileText,
    MessageSquare,
    ChevronRight,
    CheckCircle,
    ClipboardList,
    ExternalLink,
    Package,
    RefreshCw,
    ShoppingBag,
} from 'lucide-react';

// ================= PAGE SECTIONS =================

const sections = [
    { id: 'commitment', title: 'Our commitment' },
    { id: 'officer', title: 'Grievance Officer' },
    { id: 'what-to-raise', title: 'What you can raise' },
    { id: 'how-to-raise', title: 'How to raise a grievance' },
    { id: 'timelines', title: 'Timelines' },
    { id: 'escalation', title: 'Escalation' },
    { id: 'records', title: 'Records' },
];

const grievanceEmail = "shubhvikatrading@gmail.com";
const grievancePhone = '+91 8954176451';
const grievanceSubject = encodeURIComponent(
    'Grievance - Shubhvika'
);

const businessAddress =
    'Shop No. SS-53, Rajdhani Krishi Mandi, Sikar Road, Kukar Kheda, Jaipur, Rajasthan – 302013';

// ================= MAIN COMPONENT =================

export default function GrievanceRedressal() {
    const handlePrint = () => {
        window.print();
    };

    return (
        <main className="min-h-screen bg-[#f7faf7]">

            {/* ================= HERO ================= */}

            <section className="relative overflow-hidden bg-[#073d27] text-white py-20 md:py-28">

                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full border-[40px] border-white" />
                    <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full border-[40px] border-white" />
                </div>

                <div className="relative max-w-7xl mx-auto px-5 md:px-8">

                    <div className="flex items-center gap-2 text-[#a9ed78] text-sm font-bold uppercase tracking-[3px] mb-5">
                        <ShieldCheck size={19} />
                        Customer Support
                    </div>

                    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                        Grievance{' '}
                        <span className="text-[#a9ed78]">
                            Redressal
                        </span>
                    </h1>

                    <p className="mt-6 max-w-3xl text-gray-200 text-base md:text-lg leading-8">
                        Who to contact when something goes wrong,
                        how your complaints are handled and where
                        you can escalate unresolved issues.
                    </p>

                    <p className="mt-3 max-w-3xl text-gray-300 text-sm md:text-base">
                        Our grievance process is intended to support
                        customers in accordance with applicable
                        Indian consumer protection laws, including
                        the Consumer Protection (E-Commerce) Rules,
                        2020, where applicable.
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

            {/* ================= MAIN CONTENT ================= */}

            <section className="max-w-7xl mx-auto px-5 md:px-8 py-14">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                    {/* ================= SIDEBAR ================= */}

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
                                            {String(index + 1).padStart(2, '0')}.
                                        </span>

                                        <span>{section.title}</span>
                                    </a>
                                ))}
                            </nav>

                            {/* SUPPORT CARD */}

                            <div className="mt-7 bg-[#073d27] rounded-xl p-5 text-white">

                                <h3 className="font-bold text-lg mb-2">
                                    Need help?
                                </h3>

                                <p className="text-gray-300 text-sm mb-5">
                                    Our support team is available
                                    to assist you with your concerns.
                                </p>

                                <a
                                    href="tel:+919650300157"
                                    className="flex items-center gap-3 text-sm mb-4 hover:text-[#a9ed78]"
                                >
                                    <Phone size={17} />
                                    {grievancePhone}
                                </a>

                                <a
                                    href={`mailto:${grievanceEmail}`}
                                    className="flex items-center gap-3 text-sm break-all hover:text-[#a9ed78]"
                                >
                                    <Mail size={17} />
                                    {grievanceEmail}
                                </a>

                                <p className="text-xs text-gray-400 mt-4">
                                    Monday – Saturday, 9:00 AM – 6:00 PM
                                </p>

                                <a
                                    href={`mailto:${grievanceEmail}?subject=${grievanceSubject}`}
                                    className="inline-flex items-center gap-2 text-[#a9ed78] font-bold text-sm mt-5 hover:underline"
                                >
                                    Email Grievance Officer
                                    <ChevronRight size={16} />
                                </a>

                            </div>

                        </div>

                    </aside>

                    {/* ================= POLICY CONTENT ================= */}

                    <article className="lg:col-span-8">

                        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-10 space-y-12">

                            {/* SECTION 01 */}

                            <section id="commitment" className="scroll-mt-28">

                                <SectionHeading
                                    number="01"
                                    title="Our commitment"
                                />

                                <p>
                                    Shubhvika is committed
                                    to providing customers with a
                                    transparent and accessible process
                                    for raising complaints about
                                    products, orders, payments and
                                    services.
                                </p>

                                <p className="mt-4">
                                    We aim to handle grievances
                                    fairly, investigate the issues
                                    raised and communicate the
                                    outcome to the customer.
                                </p>

                                <div className="grid sm:grid-cols-2 gap-4 mt-6">

                                    <div className="bg-[#f2f8f2] border border-green-100 rounded-xl p-5">

                                        <Clock
                                            size={26}
                                            className="text-[#16834b] mb-3"
                                        />

                                        <h3 className="text-2xl font-extrabold text-[#073d27]">
                                            48 Hours
                                        </h3>

                                        <p className="text-sm text-gray-600 mt-2">
                                            Target timeframe for
                                            acknowledging a grievance.
                                        </p>

                                    </div>

                                    <div className="bg-[#f2f8f2] border border-green-100 rounded-xl p-5">

                                        <CheckCircle
                                            size={26}
                                            className="text-[#16834b] mb-3"
                                        />

                                        <h3 className="text-2xl font-extrabold text-[#073d27]">
                                            30 Days
                                        </h3>

                                        <p className="text-sm text-gray-600 mt-2">
                                            Target timeframe for
                                            resolving a grievance,
                                            subject to applicable law.
                                        </p>

                                    </div>

                                </div>

                            </section>

                            {/* SECTION 02 */}

                            <section id="officer" className="scroll-mt-28">

                                <SectionHeading
                                    number="02"
                                    title="Grievance Officer"
                                />

                                <p>
                                    For formal complaints and
                                    unresolved customer concerns,
                                    you may contact the Grievance
                                    Officer using the details below.
                                </p>

                                <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-6">

                                    <div className="flex items-center gap-3 mb-6">

                                        <div className="w-14 h-14 rounded-full bg-[#073d27] text-[#a9ed78] flex items-center justify-center">
                                            <UserCheck size={27} />
                                        </div>
                                   

                                        <div>
                                             <p className="font-bold text-[#073d27]">
                                                Shubham
                                            </p>
                                            <p className="text-sm text-gray-600">
                                                Grievance Officer,
                                                Shubhvika
                                            </p>
                                        </div>

                                    </div>

                                    <div className="space-y-5">

                                        <ContactDetail
                                            label="Designation"
                                            value="Grievance Officer, Shubhvika"
                                            icon={<FileText size={19} />}
                                        />

                                        <ContactDetail
                                            label="Email"
                                            value={grievanceEmail}
                                            icon={<Mail size={19} />}
                                            href={`mailto:${grievanceEmail}`}
                                        />

                                        <ContactDetail
                                            label="Phone"
                                            value={grievancePhone}
                                            icon={<Phone size={19} />}
                                            href="tel:+918"
                                        />

                                        <ContactDetail
                                            label="Working Hours"
                                            value="Monday – Saturday, 9:00 AM – 6:00 PM"
                                            icon={<Clock size={19} />}
                                        />

                                        <ContactDetail
                                            label="Postal Address"
                                            value={businessAddress}
                                            icon={<MapPin size={19} />}
                                        />

                                    </div>

                                </div>

                            </section>

                            {/* SECTION 03 */}

                            <section id="what-to-raise" className="scroll-mt-28">

                                <SectionHeading
                                    number="03"
                                    title="What you can raise"
                                />

                                <p>
                                    Customers may raise grievances
                                    relating to the following
                                    categories:
                                </p>

                                <div className="space-y-4 mt-6">

                                    <GrievanceCard
                                        title="Orders and Deliveries"
                                        description="Non-delivery, delayed delivery, damaged products, wrong items, missing quantities or expired stock."
                                        icon={<Package size={22} />}
                                    />

                                    <GrievanceCard
                                        title="Payments and Refunds"
                                        description="Amount debited but order not confirmed, payment reversal not received or refund delays."
                                        icon={<RefreshCw size={22} />}
                                    />

                                    <GrievanceCard
                                        title="Product Listing Concerns"
                                        description="Incorrect pricing, product descriptions, specifications or packaging information."
                                        icon={<ShoppingBag size={22} />}
                                    />

                                    <GrievanceCard
                                        title="Privacy and Personal Data"
                                        description="Requests to access, correct or erase personal information, or complaints about how personal data is processed."
                                        icon={<ShieldCheck size={22} />}
                                    />

                                    <GrievanceCard
                                        title="Intellectual Property"
                                        description="Complaints about unauthorised use of protected content, branding, images or intellectual property."
                                        icon={<FileText size={22} />}
                                    />

                                    <GrievanceCard
                                        title="Staff and Delivery Partners"
                                        description="Concerns about the conduct or service provided by our employees, representatives or delivery partners."
                                        icon={<MessageSquare size={22} />}
                                    />

                                </div>

                                <p className="mt-5">
                                    For personal data complaints,
                                    please also refer to our{' '}
                                    <Link
                                        to="/privacy"
                                        className="text-[#16834b] font-bold hover:underline"
                                    >
                                        Privacy Policy
                                    </Link>.
                                </p>

                            </section>

                            {/* SECTION 04 */}

                            <section id="how-to-raise" className="scroll-mt-28">

                                <SectionHeading
                                    number="04"
                                    title="How to raise a grievance"
                                />

                                <p>
                                    You can raise a grievance through
                                    our customer support helpline or
                                    by writing directly to the
                                    Grievance Officer.
                                </p>

                                <div className="space-y-6 mt-6">

                                    <div className="border border-gray-200 rounded-xl p-5">

                                        <div className="flex items-center gap-3 mb-3">

                                            <div className="w-10 h-10 rounded-lg bg-[#e8f5e9] text-[#16834b] flex items-center justify-center">
                                                <Phone size={21} />
                                            </div>

                                            <h3 className="font-bold text-[#073d27]">
                                                Step 1: Contact Customer Support
                                            </h3>

                                        </div>

                                        <p className="text-sm text-gray-600 leading-7">
                                            Call {grievancePhone} or email{' '}
                                            {grievanceEmail}. Include
                                            your order ID and a clear
                                            explanation of the issue.
                                        </p>

                                    </div>

                                    <div className="border border-gray-200 rounded-xl p-5">

                                        <div className="flex items-center gap-3 mb-3">

                                            <div className="w-10 h-10 rounded-lg bg-[#e8f5e9] text-[#16834b] flex items-center justify-center">
                                                <Mail size={21} />
                                            </div>

                                            <h3 className="font-bold text-[#073d27]">
                                                Step 2: Contact the Grievance Officer
                                            </h3>

                                        </div>

                                        <p className="text-sm text-gray-600 leading-7">
                                            If the matter remains
                                            unresolved, send a formal
                                            grievance to the Grievance
                                            Officer using the official
                                            contact email.
                                        </p>

                                        <ul className="mt-3 list-disc pl-5 space-y-2 text-sm text-gray-600">
                                            <li>Your order ID, if applicable.</li>
                                            <li>The mobile number used at checkout.</li>
                                            <li>A clear description of the issue.</li>
                                            <li>Details of previous communication.</li>
                                            <li>The resolution you are requesting.</li>
                                            <li>Relevant photographs or screenshots.</li>
                                        </ul>

                                        <a
                                            href={`mailto:${grievanceEmail}?subject=${grievanceSubject}`}
                                            className="inline-flex items-center gap-2 mt-5 bg-[#073d27] text-white px-5 py-3 rounded-lg text-sm font-bold hover:bg-[#16834b] transition"
                                        >
                                            <Mail size={17} />
                                            Email Grievance Officer
                                        </a>

                                    </div>

                                </div>

                                <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-5">

                                    <div className="flex items-center gap-3 mb-2">
                                        <ClipboardList
                                            size={22}
                                            className="text-[#16834b]"
                                        />

                                        <h3 className="font-bold text-[#073d27]">
                                            Grievance Reference Number
                                        </h3>
                                    </div>

                                    <p className="text-sm text-gray-600 leading-7">
                                        We aim to provide a grievance
                                        reference number when
                                        acknowledging a complaint.
                                        Please quote this reference
                                        number in future communication
                                        about the same issue.
                                    </p>

                                </div>

                            </section>

                            {/* SECTION 05 */}

                            <section id="timelines" className="scroll-mt-28">

                                <SectionHeading
                                    number="05"
                                    title="Timelines"
                                />

                                <p>
                                    We aim to process customer
                                    grievances within the following
                                    timeframes, subject to applicable
                                    legal requirements.
                                </p>

                                <div className="overflow-x-auto mt-6">

                                    <table className="w-full min-w-[500px] text-sm border-collapse">

                                        <thead>
                                            <tr className="bg-[#073d27] text-white">
                                                <th className="p-4 text-left rounded-tl-lg">
                                                    Stage
                                                </th>

                                                <th className="p-4 text-left rounded-tr-lg">
                                                    Target Timeline
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody className="divide-y divide-gray-200">

                                            <tr>
                                                <td className="p-4 font-semibold text-gray-800">
                                                    Acknowledgement with reference number
                                                </td>

                                                <td className="p-4 text-[#16834b] font-bold">
                                                    Within 48 hours
                                                </td>
                                            </tr>

                                            <tr>
                                                <td className="p-4 font-semibold text-gray-800">
                                                    Investigation and resolution
                                                </td>

                                                <td className="p-4 text-[#16834b] font-bold">
                                                    Within 30 days
                                                </td>
                                            </tr>

                                            <tr>
                                                <td className="p-4 font-semibold text-gray-800">
                                                    Refund, where approved
                                                </td>

                                                <td className="p-4 text-[#16834b] font-bold">
                                                    Initiated within 2 working days of decision
                                                </td>
                                            </tr>

                                        </tbody>

                                    </table>

                                </div>

                                <p className="mt-5 text-sm text-gray-600 leading-7">
                                    Actual refund credit time may
                                    depend on the bank or payment
                                    service provider. Please refer
                                    to our Return & Refund Policy
                                    for additional details.
                                </p>

                            </section>

                            {/* SECTION 06 */}

                            <section id="escalation" className="scroll-mt-28">

                                <SectionHeading
                                    number="06"
                                    title="Escalation"
                                />

                                <p>
                                    If you are not satisfied with
                                    the response or resolution,
                                    you may approach the
                                    appropriate external authority
                                    or dispute resolution forum.
                                </p>

                                <div className="space-y-4 mt-6">

                                    <EscalationCard
                                        number="01"
                                        title="National Consumer Helpline"
                                        description="You may contact the National Consumer Helpline operated by the Department of Consumer Affairs, Government of India."
                                        details="Helpline: 1915"
                                        href="https://consumerhelpline.gov.in/"
                                        linkText="Visit Consumer Helpline"
                                    />

                                    <EscalationCard
                                        number="02"
                                        title="Consumer Disputes Redressal Commission"
                                        description="You may approach the appropriate District, State or National Consumer Disputes Redressal Commission under applicable consumer protection law."
                                        details="Online consumer complaint services may be available through the official e-Jagriti portal."
                                        href="https://e-jagriti.gov.in/"
                                        linkText="Visit e-Jagriti"
                                    />

                                    <EscalationCard
                                        number="03"
                                        title="Data Protection Matters"
                                        description="For personal data grievances, you may use the remedies and complaint mechanisms available under applicable data protection law."
                                        details="Refer to the applicable provisions and official procedures."
                                    />

                                    <EscalationCard
                                        number="04"
                                        title="Agricultural and Seed Quality Matters"
                                        description="For seed quality concerns, you may contact the appropriate Seed Inspector or competent agricultural authority under applicable agricultural laws."
                                        details="Contact the relevant district agricultural office."
                                    />

                                </div>

                            </section>

                            {/* SECTION 07 */}

                            <section id="records" className="scroll-mt-28">

                                <SectionHeading
                                    number="07"
                                    title="Records"
                                />

                                <p>
                                    We aim to maintain records
                                    of grievances received,
                                    acknowledgements, investigation
                                    steps, actions taken and
                                    resolution outcomes.
                                </p>

                                <p className="mt-4">
                                    These records help us monitor
                                    complaint handling, identify
                                    recurring issues and improve
                                    our products and customer
                                    service.
                                </p>

                                <p className="mt-4">
                                    Grievance-related records
                                    will be retained in accordance
                                    with applicable legal
                                    requirements and our
                                    Privacy Policy.
                                </p>

                                <Link
                                    to="/privacy"
                                    className="inline-flex items-center gap-2 mt-3 text-[#16834b] font-bold text-sm hover:underline"
                                >
                                    Read Privacy Policy
                                    <ChevronRight size={16} />
                                </Link>

                            </section>

                            {/* CONTACT CARD */}

                            <section className="border-t border-gray-200 pt-8">

                                <h2 className="text-2xl font-extrabold text-[#073d27] mb-4">
                                    Contact Shubhvika
                                </h2>

                                <p className="text-gray-600 leading-7">
                                    For questions about complaints,
                                    orders or customer service,
                                    contact our team.
                                </p>

                                <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-6">

                                    <div className="space-y-5">

                                        <ContactDetail
                                            label="Customer Support Email"
                                            value={grievanceEmail}
                                            icon={<Mail size={19} />}
                                            href={`mailto:${grievanceEmail}`}
                                        />

                                        <ContactDetail
                                            label="Phone"
                                            value={grievancePhone}
                                            icon={<Phone size={19} />}
                                            href="tel:+919650300157"
                                        />

                                        <ContactDetail
                                            label="Business Address"
                                            value={businessAddress}
                                            icon={<MapPin size={19} />}
                                        />

                                    </div>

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
                                    <PolicyLink to="/cancellation-policy" label="Cancellation Policy" />
                                    <PolicyLink to="/return-refund-policy" label="Return & Refund Policy" />
                                    <PolicyLink to="/faqs" label="FAQs" />

                                </div>

                            </section>

                            {/* FINAL CARD */}

                            <div className="bg-[#073d27] text-white rounded-xl p-6">

                                <div className="flex items-center gap-3 mb-3">

                                    <ShieldCheck
                                        className="text-[#a9ed78]"
                                        size={26}
                                    />

                                    <h3 className="text-lg font-bold">
                                        Your Concerns Matter to Us
                                    </h3>

                                </div>

                                <p className="text-gray-300 text-sm leading-7">
                                    Shubhvika aims
                                    to handle customer complaints
                                    responsibly, communicate
                                    clearly and continuously
                                    improve its services.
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

function GrievanceCard({ title, description, icon }) {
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

function EscalationCard({
    number,
    title,
    description,
    details,
    href,
    linkText,
}) {
    return (
        <div className="border border-gray-200 rounded-xl p-5">

            <div className="flex items-start gap-4">

                <div className="w-10 h-10 rounded-lg bg-[#e8f5e9] text-[#16834b] flex items-center justify-center font-extrabold shrink-0">
                    {number}
                </div>

                <div className="flex-1">

                    <h3 className="font-bold text-[#073d27] mb-2">
                        {title}
                    </h3>

                    <p className="text-sm text-gray-600 leading-7">
                        {description}
                    </p>

                    {details && (
                        <p className="text-sm font-semibold text-gray-700 mt-3">
                            {details}
                        </p>
                    )}

                    {href && (
                        <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 mt-4 text-[#16834b] text-sm font-bold hover:underline"
                        >
                            {linkText}
                            <ExternalLink size={15} />
                        </a>
                    )}

                </div>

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
