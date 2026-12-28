
import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Search,
    Printer,
    ChevronDown,
    ChevronUp,
    ShoppingBag,
    CreditCard,
    Truck,
    RefreshCcw,
    Sprout,
    Phone,
    Mail,
    ShieldCheck,
    MessageCircle,
    FileText,
    HelpCircle,
    X,
} from 'lucide-react';

const faqSections = [
    {
        id: 'orders',
        number: '01',
        title: 'Orders',
        icon: ShoppingBag,
        questions: [
            {
                question: 'How do I place an order?',
                answer: 'Browse the products on our website, open the product you need, select the required quantity and add it to your cart. Review your cart, proceed to checkout, enter your delivery details and complete the available payment process. Your order is subject to confirmation.',
            },
            {
                question: 'Do I need an account?',
                answer: 'You may be asked to register or log in to complete certain website activities. Please follow the account and checkout options displayed on the website.',
            },
            {
                question: 'Is there a minimum order value?',
                answer: 'Any applicable minimum order value or quantity requirement will be displayed on the website or communicated in the quotation. For bulk and institutional requirements, please contact our team.',
            },
            {
                question: 'Can I change or cancel an order?',
                answer: 'Please contact us as soon as possible with your order details. Cancellation of a paid order is generally possible only before dispatch and subject to the applicable Cancellation Policy. After dispatch, the shipment may not be cancellable.',
                link: { label: 'Read Cancellation Policy', to: '/cancellation-policy' },
            },
            {
                question: 'How do I track my order?',
                answer: 'After dispatch, use the tracking details shared with you through the available order communication or contact our support team with your order reference. Tracking facilities depend on the shipment and courier integration.',
            },
            {
                question: 'Will I get a GST invoice?',
                answer: 'Applicable GST invoice details are provided for eligible orders. Please ensure that your billing name, address and GSTIN, where applicable, are correctly provided during the order process.',
            },
        ],
    },
    {
        id: 'payments',
        number: '02',
        title: 'Payments',
        icon: CreditCard,
        questions: [
            {
                question: 'Which payment methods do you accept?',
                answer: 'Available payment methods are displayed during checkout. For bulk orders, payment may be arranged through bank transfer (NEFT, RTGS or IMPS) or UPI against the applicable proforma invoice, according to the agreed quotation.',
                link: { label: 'Read Payment Policy', to: '/payment-policy' },
            },
            {
                question: "My money was debited but the order isn't confirmed.",
                answer: 'Please do not immediately place the same order again. Keep your payment reference, UTR or transaction ID and contact our support team with your registered mobile number and order details so the payment can be checked.',
            },
            {
                question: 'The payment failed. When will I get my money back?',
                answer: 'If an amount was debited despite a failed or unconfirmed payment, the reversal is generally handled through the bank or payment provider. The actual time depends on the payment provider and bank. Contact us with your transaction reference if the amount has not been reversed.',
            },
            {
                question: 'Is paying on this site safe?',
                answer: 'Use only the payment methods presented through the official website checkout. Never share your UPI PIN, banking password, card PIN or OTP with anyone claiming to represent Shubhvika.',
            },
            {
                question: 'How long does the payment QR stay valid?',
                answer: 'QR validity depends on the payment request and payment provider. Follow the validity information displayed with the QR code. If it expires, generate a fresh payment request through the website rather than paying an expired request.',
            },
        ],
    },
    {
        id: 'delivery',
        number: '03',
        title: 'Delivery',
        icon: Truck,
        questions: [
            {
                question: 'Where do you deliver?',
                answer: 'We aim to deliver to serviceable PIN codes across India through available courier and transport partners. Serviceability depends on the product, destination and carrier network.',
            },
            {
                question: 'How soon will my order ship?',
                answer: 'The usual dispatch estimate is 2–4 working days after successful payment, excluding Sundays and public holidays. Bulky equipment and special orders may require additional preparation and transport time.',
            },
            {
                question: 'What are the delivery charges?',
                answer: 'Delivery charges depend on the destination PIN code, shipment weight, dimensions and transport method. Applicable charges will be communicated during checkout or in the quotation.',
            },
            {
                question: 'Why can’t some products be delivered to my area?',
                answer: 'Some destinations may be outside the courier service area. Remote, hilly, island or other restricted locations may have limited serviceability. Certain seed varieties or products may also be subject to state-level restrictions.',
            },
            {
                question: 'What should I check when the parcel arrives?',
                answer: 'Check the parcel packaging and the items received. If you notice visible damage, missing items, an incorrect product or another issue, document it with photographs and contact us promptly. The supplied policy requests reporting such issues within 7 days; visible transit damage should also be noted on the carrier delivery document.',
                link: { label: 'Read Shipping Policy', to: '/shipping-policy' },
            },
        ],
    },
    {
        id: 'returns',
        number: '04',
        title: 'Returns & Refunds',
        icon: RefreshCcw,
        questions: [
            {
                question: 'Can I return a product?',
                answer: 'Return eligibility depends on the product category and condition. Opened seed packets are generally not returnable. Sealed eligible products and unused machinery may qualify subject to the applicable conditions. Damaged, wrong, missing or defective items should be reported with supporting evidence.',
                link: { label: 'Read Return & Refund Policy', to: '/return-refund-policy' },
            },
            {
                question: 'How do I raise a claim?',
                answer: 'Contact our support team within the applicable reporting period. Include your order ID, registered mobile number, a description of the issue and clear photographs. Retain the original packaging and affected product until the claim is reviewed.',
            },
            {
                question: 'How and when will I get my refund?',
                answer: 'Approved refunds are generally processed through the original payment method. The policy provides an estimated processing period of 7–10 working days for the amount to reach the customer after refund processing, depending on the bank or payment provider.',
                link: { label: 'Read Return & Refund Policy', to: '/return-refund-policy' },
            },
            {
                question: 'I ordered the wrong product by mistake.',
                answer: 'Contact us immediately with your order reference. If the order has not been dispatched, cancellation or modification may be possible subject to order status and approval. Once dispatched, changes may not be possible.',
            },
            {
                question: 'Does machinery come with a warranty?',
                answer: 'Machinery and equipment may carry a manufacturer warranty where applicable. Warranty coverage, duration and service conditions are governed by the manufacturer’s warranty documentation. Keep the invoice, warranty card and product details.',
            },
        ],
    },
    {
        id: 'products',
        number: '05',
        title: 'Products',
        icon: Sprout,
        questions: [
            {
                question: 'What do you sell?',
                answer: 'Shubhvika offers agricultural products including seeds, traps and repellents, and farm machinery. Product availability and specifications are displayed on the relevant product pages.',
            },
            {
                question: 'Which seed or trap should I use for my crop?',
                answer: 'Product suitability depends on the crop, variety, pest or disease, local conditions and intended use. Read the manufacturer’s label and instructions carefully and consult a qualified agronomist or local agricultural expert for crop-specific recommendations.',
            },
            {
                question: 'Are your products genuine?',
                answer: 'We aim to supply genuine products in their applicable manufacturer packaging. Check the manufacturer details, batch or lot number, seal, expiry or validity information and product label when you receive your order. Contact us if you suspect an issue.',
            },
            {
                question: 'How should I store seeds?',
                answer: 'Follow the storage instructions printed on the manufacturer’s seed packet. Keep seeds in their original sealed packaging where possible and protect them from moisture, excessive heat and unsuitable storage conditions.',
            },
            {
                question: 'Can I resell products bought here?',
                answer: 'Resale is subject to applicable licences, registrations, product-specific laws and the relevant supplier or manufacturer conditions. Buyers who stock or resell seeds must hold the applicable licence required by their State Agriculture Department.',
                link: { label: 'Read Bulk Order Terms', to: '/bulk-order-terms' },
            },
        ],
    },
];

const relatedPolicies = [
    { label: 'Shipping Policy', to: '/shipping-policy' },
    { label: 'Return & Refund Policy', to: '/return-refund-policy' },
    { label: 'Payment Policy', to: '/payment-policy' },
    { label: 'Cancellation Policy', to: '/cancellation-policy' },
    { label: 'Grievance Redressal', to: '/grievance-redressal' },
    { label: 'Bulk Order Terms', to: '/bulk-order-terms' },
];

export default function FAQs() {
    const [search, setSearch] = useState('');
    const [openItems, setOpenItems] = useState({});

    const filteredSections = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return faqSections;

        return faqSections
            .map((section) => ({
                ...section,
                questions: section.questions.filter((item) =>
                    `${item.question} ${item.answer} ${section.title}`
                        .toLowerCase()
                        .includes(query)
                ),
            }))
            .filter((section) => section.questions.length > 0);
    }, [search]);

    const toggleQuestion = (key) => {
        setOpenItems((previous) => ({
            ...previous,
            [key]: !previous[key],
        }));
    };

    const expandAll = () => {
        const expanded = {};

        filteredSections.forEach((section) => {
            section.questions.forEach((item) => {
                expanded[`${section.id}-${item.question}`] = true;
            });
        });

        setOpenItems(expanded);
    };

    const collapseAll = () => setOpenItems({});

    const totalResults = filteredSections.reduce(
        (total, section) => total + section.questions.length,
        0
    );

    return (
      <main className="min-h-screen bg-[#f7faf7]">
        {/* ================= HERO ================= */}

        <section className="relative overflow-hidden bg-[#073d27] text-white py-20 md:py-24">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute -top-24 -right-20 w-96 h-96 rounded-full border-[40px] border-white" />
            <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full border-[40px] border-white" />
          </div>

          <div className="relative max-w-7xl mx-auto px-5 md:px-8">
            <div className="flex items-center gap-2 text-[#a9ed78] text-sm font-bold uppercase tracking-[3px] mb-5">
              <HelpCircle size={20} />
              Help & Support
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold">
              Frequently Asked <span className="text-[#a9ed78]">Questions</span>
            </h1>

            <p className="mt-6 max-w-3xl text-gray-200 text-base md:text-lg leading-8">
              Quick answers about ordering, paying, delivery, returns and the
              seeds, traps and farm machinery available from SAMRIDDHI
              ENTERPRISES.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm">
                Last updated: 2 November 2026
              </span>

              <button
                onClick={() => window.print()}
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
              <div className="lg:sticky lg:top-24 space-y-6">
                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                  <h2 className="text-lg font-extrabold text-[#073d27] mb-5">
                    On this page
                  </h2>

                  <nav className="space-y-2">
                    {faqSections.map((section) => {
                      const Icon = section.icon;

                      return (
                        <a
                          key={section.id}
                          href={`#${section.id}`}
                          className="flex items-center gap-3 p-3 rounded-lg text-sm text-gray-600 hover:bg-green-50 hover:text-[#16834b] transition"
                        >
                          <Icon size={18} className="text-[#16834b]" />

                          <span className="font-bold text-[#16834b]">
                            {section.number}.
                          </span>

                          {section.title}
                        </a>
                      );
                    })}
                  </nav>
                </div>

                {/* SUPPORT CARD */}

                <div className="bg-[#073d27] rounded-2xl p-6 text-white">
                  <div className="flex items-center gap-3 mb-4">
                    <MessageCircle className="text-[#a9ed78]" size={23} />

                    <h3 className="font-extrabold text-lg">Still need help?</h3>
                  </div>

                  <p className="text-sm text-gray-300 leading-7 mb-5">
                    Our support team can help with order enquiries, payments,
                    delivery and product questions.
                  </p>

                  <a
                    href="tel:+919650300157"
                    className="flex items-center gap-3 text-sm mb-4 hover:text-[#a9ed78] transition"
                  >
                    <Phone size={17} />
                    +91 8954176451                  </a>

                  <a
                    href="mailto:himaanixtrading@gmail.com"
                    className="flex items-center gap-3 text-sm break-all hover:text-[#a9ed78] transition"
                  >
                    <Mail size={17} />
                    shubhvikatrading@gmail.com                  </a>

                  <p className="text-xs text-gray-400 mt-4">
                    Monday – Saturday, 9:00 AM – 6:00 PM
                  </p>

                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center w-full mt-6 bg-[#a9ed78] text-[#073d27] font-bold rounded-lg py-3 hover:bg-white transition"
                  >
                    Contact Us
                  </Link>

                  <Link
                    to="/grievance-redressal"
                    className="block text-center text-[#a9ed78] text-sm font-semibold mt-4 hover:underline"
                  >
                    Grievance Redressal
                  </Link>
                </div>
              </div>
            </aside>

            {/* ================= FAQ CONTENT ================= */}

            <div className="lg:col-span-8">
              {/* SEARCH */}

              <div className="bg-white border border-gray-200 rounded-2xl p-5 md:p-6 shadow-sm mb-8">
                <label className="block font-bold text-[#073d27] mb-3">
                  Search frequently asked questions
                </label>

                <div className="relative">
                  <Search
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search orders, payment, delivery, refunds..."
                    className="w-full border border-gray-200 rounded-xl pl-12 pr-12 py-4 text-sm outline-none focus:border-[#16834b] focus:ring-2 focus:ring-green-100"
                  />

                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      aria-label="Clear search"
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500"
                    >
                      <X size={19} />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap justify-between items-center gap-3 mt-4">
                  <p className="text-sm text-gray-500">
                    {totalResults} questions found
                  </p>

                  <div className="flex gap-4 text-sm font-bold">
                    <button
                      type="button"
                      onClick={expandAll}
                      className="text-[#16834b] hover:underline"
                    >
                      Expand all
                    </button>

                    <button
                      type="button"
                      onClick={collapseAll}
                      className="text-gray-500 hover:text-red-500"
                    >
                      Collapse all
                    </button>
                  </div>
                </div>
              </div>

              {/* FAQ SECTIONS */}

              <div className="space-y-8">
                {filteredSections.map((section) => {
                  const Icon = section.icon;

                  return (
                    <section
                      key={section.id}
                      id={section.id}
                      className="scroll-mt-28"
                    >
                      <div className="flex items-center gap-4 mb-5">
                        <div className="w-12 h-12 rounded-xl bg-[#e8f5e9] text-[#16834b] flex items-center justify-center">
                          <Icon size={23} />
                        </div>

                        <div>
                          <p className="text-xs font-extrabold tracking-widest text-[#16834b]">
                            SECTION {section.number}
                          </p>

                          <h2 className="text-2xl font-extrabold text-[#073d27]">
                            {section.title}
                          </h2>
                        </div>
                      </div>

                      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden divide-y divide-gray-100">
                        {section.questions.map((item, index) => {
                          const key = `${section.id}-${item.question}`;
                          const isOpen = !!openItems[key];

                          return (
                            <div key={key}>
                              <button
                                type="button"
                                onClick={() => toggleQuestion(key)}
                                aria-expanded={isOpen}
                                className="w-full flex items-center justify-between gap-5 text-left p-5 md:px-6 hover:bg-green-50/70 transition"
                              >
                                <span className="flex items-start gap-4">
                                  <span className="text-sm font-extrabold text-[#16834b] mt-0.5">
                                    {String(index + 1).padStart(2, "0")}
                                  </span>

                                  <span className="font-bold text-[#073d27] leading-6">
                                    {item.question}
                                  </span>
                                </span>

                                <span className="shrink-0 text-[#16834b]">
                                  {isOpen ? (
                                    <ChevronUp size={21} />
                                  ) : (
                                    <ChevronDown size={21} />
                                  )}
                                </span>
                              </button>

                              {isOpen && (
                                <div className="px-5 md:px-6 pb-6 pl-14 md:pl-16">
                                  <p className="text-sm text-gray-600 leading-8">
                                    {item.answer}
                                  </p>

                                  {item.link && (
                                    <Link
                                      to={item.link.to}
                                      className="inline-flex items-center gap-2 mt-4 text-sm font-bold text-[#16834b] hover:underline"
                                    >
                                      <FileText size={16} />
                                      {item.link.label}
                                    </Link>
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  );
                })}

                {/* NO SEARCH RESULTS */}

                {filteredSections.length === 0 && (
                  <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center">
                    <Search size={40} className="mx-auto text-gray-300 mb-4" />

                    <h3 className="text-xl font-bold text-[#073d27]">
                      No questions found
                    </h3>

                    <p className="text-gray-500 text-sm mt-2">
                      Try searching with another keyword.
                    </p>

                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      className="mt-5 bg-[#16834b] text-white px-5 py-3 rounded-lg font-bold hover:bg-[#073d27] transition"
                    >
                      Clear Search
                    </button>
                  </div>
                )}
              </div>

              {/* RELATED POLICIES */}

              <section className="mt-12">
                <h2 className="text-2xl font-extrabold text-[#073d27] mb-5">
                  Related Policies
                </h2>

                <div className="grid sm:grid-cols-2 gap-3">
                  {relatedPolicies.map((policy) => (
                    <Link
                      key={policy.to}
                      to={policy.to}
                      className="flex items-center justify-between gap-3 bg-white border border-gray-200 rounded-xl p-4 text-sm font-bold text-gray-700 hover:border-[#16834b] hover:text-[#16834b] hover:bg-green-50 transition"
                    >
                      {policy.label}
                      <ChevronDown size={17} className="-rotate-90" />
                    </Link>
                  ))}
                </div>
              </section>

              {/* FINAL SUPPORT CARD */}

              <div className="mt-10 bg-[#073d27] rounded-2xl p-7 md:p-9 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <ShieldCheck size={27} className="text-[#a9ed78]" />

                  <h2 className="text-xl md:text-2xl font-extrabold">
                    We're here to help
                  </h2>
                </div>

                <p className="text-gray-300 leading-7 text-sm mb-6">
                  If your question is not covered here, contact SAMRIDDHI
                  ENTERPRISES. Please include your order reference when
                  contacting us about an existing order.
                </p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="tel:+919650300157"
                    className="inline-flex items-center gap-2 bg-[#a9ed78] text-[#073d27] px-5 py-3 rounded-lg font-bold hover:bg-white transition"
                  >
                    <Phone size={17} />
                    Call Us
                  </a>

                  <a
                    href="mailto:himaanixtrading@gmail.com"
                    className="inline-flex items-center gap-2 border border-white/30 px-5 py-3 rounded-lg font-bold hover:bg-white/10 transition"
                  >
                    <Mail size={17} />
                    Email Support
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    );
}
