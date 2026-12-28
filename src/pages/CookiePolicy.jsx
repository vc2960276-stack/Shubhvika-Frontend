
import React from 'react';
import { Link } from 'react-router-dom';
import {
    Printer,
    Phone,
    Mail,
    Cookie,
    ShieldCheck,
    Database,
    ShoppingCart,
    Heart,
    Clock,
    MapPin,
    Eye,
    Settings,
    Trash2,
    CheckCircle,
    AlertTriangle,
    ChevronRight,
    FileText,
    Monitor,
    Info,
} from 'lucide-react';

const sections = [
    { id: 'what', title: 'What cookies and local storage are' },
    { id: 'what-we-use', title: 'What we use' },
    { id: 'analytics', title: 'Analytics and advertising cookies' },
    { id: 'control', title: 'How to control them' },
    { id: 'more', title: 'More information' },
];

const storageItems = [
    {
        name: 'samriddhi-cart',
        type: 'Local storage (essential)',
        purpose: 'Remembers products and quantities in your shopping cart.',
        lifetime: 'Until you clear it or complete the applicable checkout process.',
        icon: <ShoppingCart size={21} />,
        category: 'Essential',
    },
    {
        name: 'samriddhi-wishlist',
        type: 'Local storage (essential)',
        purpose: 'Remembers products you have saved to your wishlist.',
        lifetime: 'Until you remove the items or clear browser storage.',
        icon: <Heart size={21} />,
        category: 'Essential',
    },
    {
        name: 'samriddhi-recent',
        type: 'Local storage (functional)',
        purpose: 'Helps display products you viewed recently.',
        lifetime: 'Until you clear your browser data or the stored item is removed.',
        icon: <Eye size={21} />,
        category: 'Functional',
    },
    {
        name: 'samriddhi-pin',
        type: 'Local storage (functional)',
        purpose: 'Remembers the delivery PIN code selected through the delivery-location feature.',
        lifetime: 'Until you change or clear the stored PIN code.',
        icon: <MapPin size={21} />,
        category: 'Functional',
    },
];

export default function CookiePolicy() {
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
              <Cookie size={19} />
              Privacy
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Cookie <span className="text-[#a9ed78]">Policy</span>
            </h1>

            <p className="mt-6 max-w-3xl text-gray-200 text-base md:text-lg leading-8">
              Learn about the browser storage technologies used by SAMRIDDHI
              ENTERPRISES, what information they remember, how long it stays on
              your device and how you can control or clear it.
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
                    Questions about cookies?
                  </h3>

                  <p className="text-gray-300 text-sm mb-5">
                    Contact our team if you have questions about browser storage
                    or personal data.
                  </p>

                  <a
                    href="tel:+919650300157"
                    className="flex items-center gap-3 text-sm mb-4 hover:text-[#a9ed78]"
                  >
                    <Phone size={17} />
                    +91 8954176451                  </a>

                  <a
                    href="mailto:himaanixtrading@gmail.com?subject=Cookie%20Policy%20Enquiry"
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
                {/* 01 WHAT ARE COOKIES */}
                <section id="what" className="scroll-mt-28">
                  <SectionHeading
                    number="01"
                    title="What cookies and local storage are"
                    icon={<Cookie size={22} />}
                  />

                  <div className="grid sm:grid-cols-2 gap-4 mb-6">
                    <div className="border border-gray-200 rounded-xl p-5">
                      <div className="w-11 h-11 rounded-xl bg-[#e8f5e9] flex items-center justify-center text-[#16834b] mb-4">
                        <Cookie size={23} />
                      </div>

                      <h3 className="font-bold text-[#073d27] mb-2">Cookies</h3>

                      <p className="text-sm text-gray-600 leading-7">
                        Small text files that websites can store in your browser
                        to remember information between visits or requests.
                      </p>
                    </div>

                    <div className="border border-gray-200 rounded-xl p-5">
                      <div className="w-11 h-11 rounded-xl bg-[#e8f5e9] flex items-center justify-center text-[#16834b] mb-4">
                        <Database size={23} />
                      </div>

                      <h3 className="font-bold text-[#073d27] mb-2">
                        Local Storage
                      </h3>

                      <p className="text-sm text-gray-600 leading-7">
                        A browser feature that allows a website to remember
                        information on your device without sending it to the
                        server with every request.
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-700 leading-7">
                    Shubhvika aims to use browser storage
                    technologies sparingly for the purposes described in this
                    policy. The actual storage items used may depend on the
                    features enabled on the website.
                  </p>
                </section>

                {/* 02 WHAT WE USE */}
                <section id="what-we-use" className="scroll-mt-28">
                  <SectionHeading
                    number="02"
                    title="What we use"
                    icon={<Settings size={22} />}
                  />

                  <p className="mb-6">
                    The following table describes the browser storage keys
                    specified for the website. Please ensure that these names
                    match the keys used in your actual frontend code.
                  </p>

                  <div className="space-y-4">
                    {storageItems.map((item) => (
                      <div
                        key={item.name}
                        className="border border-gray-200 rounded-xl p-5 hover:border-green-300 transition"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-xl bg-[#e8f5e9] text-[#16834b] flex items-center justify-center">
                              {item.icon}
                            </div>

                            <div>
                              <h3 className="font-bold text-[#073d27]">
                                {item.name}
                              </h3>

                              <p className="text-xs text-gray-500">
                                {item.type}
                              </p>
                            </div>
                          </div>

                          <span
                            className={`text-xs font-bold px-3 py-1 rounded-full ${
                              item.category === "Essential"
                                ? "bg-green-100 text-green-800"
                                : "bg-blue-50 text-blue-700"
                            }`}
                          >
                            {item.category}
                          </span>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-1">
                              Purpose
                            </p>

                            <p className="text-sm text-gray-600 leading-6">
                              {item.purpose}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-1">
                              Lifetime
                            </p>

                            <p className="text-sm text-gray-600 leading-6">
                              {item.lifetime}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <ShieldCheck size={21} className="text-[#16834b]" />

                      <h3 className="font-bold text-[#073d27]">
                        Information stored on your device
                      </h3>
                    </div>

                    <p className="text-sm text-gray-600 leading-7">
                      The original policy states that these local-storage values
                      remain on your device and are not used to track you across
                      unrelated websites. Third-party payment services or UPI
                      applications may use their own storage technologies on
                      their respective domains.
                    </p>
                  </div>
                </section>

                {/* 03 ANALYTICS */}
                <section id="analytics" className="scroll-mt-28">
                  <SectionHeading
                    number="03"
                    title="Analytics and advertising cookies"
                    icon={<Eye size={22} />}
                  />

                  <div className="bg-[#f2f8f2] border border-green-100 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <CheckCircle size={23} className="text-[#16834b]" />

                      <h3 className="font-bold text-[#073d27]">
                        No analytics or advertising cookies declared
                      </h3>
                    </div>

                    <p className="text-gray-700 leading-7">
                      According to the current policy information supplied for
                      this website, we do not currently use analytics,
                      advertising or retargeting cookies, and do not share
                      browsing data with advertisers.
                    </p>
                  </div>

                  <p className="mt-5">
                    If analytics or advertising technologies are introduced in
                    the future, this policy will be updated to explain their
                    purpose and the applicable choices or consent requirements.
                  </p>
                </section>

                {/* 04 CONTROL */}
                <section id="control" className="scroll-mt-28">
                  <SectionHeading
                    number="04"
                    title="How to control them"
                    icon={<Trash2 size={22} />}
                  />

                  <p>
                    You can manage browser storage through the website's
                    features or your browser settings.
                  </p>

                  <div className="space-y-4 mt-6">
                    <ControlCard
                      icon={<ShoppingCart size={22} />}
                      title="Remove cart items"
                      description="Open your Cart page to review or remove products and quantities."
                      link="/cart"
                      linkLabel="Open Cart"
                    />

                    <ControlCard
                      icon={<Heart size={22} />}
                      title="Manage your wishlist"
                      description="Open your Wishlist page to remove saved products, if this feature is enabled on your website."
                      link="/wishlist"
                      linkLabel="Open Wishlist"
                    />

                    <ControlCard
                      icon={<Monitor size={22} />}
                      title="Clear browser site data"
                      description="Open your browser's site settings for the Shubhvika website and clear its stored cookies and local storage."
                    />

                    <ControlCard
                      icon={<Settings size={22} />}
                      title="Block browser storage"
                      description="Most browsers provide settings to restrict cookies or site storage. Blocking essential storage may affect cart, wishlist and checkout functionality."
                    />
                  </div>

                  <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <AlertTriangle size={21} className="text-amber-600" />

                      <h3 className="font-bold text-amber-900">
                        Before clearing browser data
                      </h3>
                    </div>

                    <p className="text-sm text-amber-900 leading-7">
                      Clearing site data may remove saved cart products,
                      wishlist items, recently viewed products and delivery PIN
                      preferences. You may need to enter this information again.
                    </p>
                  </div>
                </section>

                {/* 05 MORE INFORMATION */}
                <section id="more" className="scroll-mt-28">
                  <SectionHeading
                    number="05"
                    title="More information"
                    icon={<FileText size={22} />}
                  />

                  <p>
                    This Cookie Policy should be read together with our Privacy
                    Policy, which explains how Shubhvika handles
                    personal information and customer data.
                  </p>

                  <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Info size={22} className="text-[#16834b]" />

                      <h3 className="font-bold text-[#073d27] text-lg">
                        Questions about this policy?
                      </h3>
                    </div>

                    <p className="text-sm text-gray-600 leading-7 mb-5">
                      If you have questions about cookies, local storage or our
                      privacy practices, contact our support team.
                    </p>

                    <div className="space-y-3">
                      <a
                        href="tel:+919650300157"
                        className="flex items-center gap-3 text-sm font-semibold text-gray-700 hover:text-[#16834b]"
                      >
                        <Phone size={18} className="text-[#16834b]" />
                        +91 8954176451                      </a>

                      <a
                        href="mailto:himaanixtrading@gmail.com?subject=Cookie%20Policy%20Enquiry"
                        className="flex items-center gap-3 text-sm font-semibold text-gray-700 hover:text-[#16834b] break-all"
                      >
                        <Mail size={18} className="text-[#16834b] shrink-0" />
                        shubhvikatrading@gmail.com                      </a>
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

                    <PolicyLink
                      to="/return-refund-policy"
                      label="Return & Refund Policy"
                    />

                    <PolicyLink to="/payment-policy" label="Payment Policy" />

                    <PolicyLink
                      to="/grievance-redressal"
                      label="Grievance Redressal"
                    />

                    <PolicyLink to="/disclaimer" label="Disclaimer" />
                  </div>
                </section>

                {/* FINAL NOTE */}
                <div className="bg-[#073d27] text-white rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <ShieldCheck size={25} className="text-[#a9ed78]" />

                    <h3 className="font-extrabold text-lg">
                      Your Browser, Your Choice
                    </h3>
                  </div>

                  <p className="text-gray-300 text-sm leading-7">
                    You can review and manage the browser storage associated
                    with our website through your browser settings. Please
                    remember that restricting essential storage may affect some
                    shopping functionality.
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

function ControlCard({ icon, title, description, link, linkLabel }) {
    return (
        <div className="border border-gray-200 rounded-xl p-5">

            <div className="flex items-start gap-3">

                <div className="w-11 h-11 rounded-xl bg-[#e8f5e9] text-[#16834b] flex items-center justify-center shrink-0">
                    {icon}
                </div>

                <div className="flex-1">

                    <h3 className="font-bold text-[#073d27] mb-1">
                        {title}
                    </h3>

                    <p className="text-sm text-gray-600 leading-7">
                        {description}
                    </p>

                    {link && (
                        <Link
                            to={link}
                            className="inline-flex items-center gap-2 mt-3 text-sm font-bold text-[#16834b] hover:underline"
                        >
                            {linkLabel}
                            <ChevronRight size={15} />
                        </Link>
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
