
import React from 'react';
import { Link } from 'react-router-dom';
import {
    Printer,
    Phone,
    Mail,
    CreditCard,
    ShieldCheck,
    Clock,
    CheckCircle,
    AlertTriangle,
    IndianRupee,
    Receipt,
    Lock,
    RefreshCw,
    ChevronRight,
    Smartphone,
    FileText,
    Headphones,
    Wallet,
    Info,
    ExternalLink,
} from 'lucide-react';

const sections = [
    { id: 'methods', title: 'Accepted payment methods' },
    { id: 'how-it-works', title: 'How a payment is confirmed' },
    { id: 'pending', title: 'Pending payments' },
    { id: 'failed', title: 'Failed payments and auto-reversal' },
    { id: 'security', title: 'Security and data' },
    { id: 'invoice', title: 'Pricing, GST and invoices' },
    { id: 'refunds', title: 'Refunds' },
    { id: 'help', title: 'Payment help' },
];

export default function PaymentPolicy() {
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
              <CreditCard size={19} />
              Customer Service
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Payment <span className="text-[#a9ed78]">Policy</span>
            </h1>

            <p className="mt-6 max-w-3xl text-gray-200 text-base md:text-lg leading-8">
              Understand how UPI payments through PayU are processed, how
              successful payments are confirmed, what happens when transactions
              are pending or failed, and how refunds are handled.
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
                    Need payment assistance?
                  </h3>

                  <p className="text-gray-300 text-sm mb-5">
                    Contact our customer support team with your order ID and UPI
                    transaction reference.
                  </p>

                  <a
                    href="tel:+919650300157"
                    className="flex items-center gap-3 text-sm mb-4 hover:text-[#a9ed78]"
                  >
                    <Phone size={17} />
                    +91 8954176451                  </a>

                  <a
                    href="mailto:himaanixtrading@gmail.com?subject=Payment%20Assistance"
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
                {/* 01 PAYMENT METHODS */}
                <section id="methods" className="scroll-mt-28">
                  <SectionHeading
                    number="01"
                    title="Accepted payment methods"
                    icon={<Wallet size={22} />}
                  />

                  <div className="bg-[#f2f8f2] border border-green-100 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center">
                        <Smartphone size={25} className="text-[#16834b]" />
                      </div>

                      <div>
                        <h3 className="font-extrabold text-[#073d27] text-lg">
                          UPI Payments
                        </h3>
                        <p className="text-sm text-gray-500">
                          Through PayU, subject to availability
                        </p>
                      </div>
                    </div>

                    <p className="text-gray-700 leading-7">
                      The payment method described in this policy is UPI through
                      PayU. When you place an order, a UPI payment request may
                      be generated through the payment gateway.
                    </p>

                    <p className="text-gray-700 leading-7 mt-3">
                      You may be able to scan the displayed QR code using a
                      supported UPI application or choose the option to open a
                      UPI app on a compatible mobile device.
                    </p>
                  </div>

                  <h3 className="font-bold text-[#073d27] mt-6 mb-3">
                    UPI applications
                  </h3>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {["Google Pay", "PhonePe", "Paytm", "BHIM / Bank UPI"].map(
                      (name) => (
                        <div
                          key={name}
                          className="border border-gray-200 rounded-xl p-4 text-center"
                        >
                          <Smartphone
                            size={22}
                            className="mx-auto text-[#16834b] mb-2"
                          />
                          <p className="text-sm font-bold text-gray-700">
                            {name}
                          </p>
                        </div>
                      ),
                    )}
                  </div>

                  <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <Info size={21} className="text-amber-600" />
                      <h3 className="font-bold text-amber-900">
                        Other payment methods
                      </h3>
                    </div>

                    <p className="text-sm text-amber-900 leading-7">
                      Cash on delivery, cards, net banking and wallets are not
                      included in the payment options described in this policy.
                      If additional methods become available, they will be shown
                      at checkout and this policy will be updated.
                    </p>
                  </div>

                  <div className="mt-6 border border-gray-200 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <ShieldCheck size={22} className="text-[#16834b]" />
                      <h3 className="font-bold text-[#073d27]">
                        Payment Gateway
                      </h3>
                    </div>

                    <p className="text-sm text-gray-600 leading-7">
                      PayU is the payment gateway identified in this policy.
                      Payment processing and transaction verification are
                      subject to the gateway's actual integration and applicable
                      terms.
                    </p>

                    <a
                      href="https://payu.in/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 mt-4 text-sm font-bold text-[#16834b] hover:underline"
                    >
                      Visit PayU
                      <ExternalLink size={15} />
                    </a>
                  </div>
                </section>

                {/* 02 CONFIRMATION */}
                <section id="how-it-works" className="scroll-mt-28">
                  <SectionHeading
                    number="02"
                    title="How a payment is confirmed"
                    icon={<CheckCircle size={22} />}
                  />

                  <p>
                    A payment is considered successful only after its status has
                    been verified through the applicable payment gateway and
                    recorded against the order.
                  </p>

                  <div className="space-y-5 mt-6">
                    <StepItem
                      number="01"
                      title="Submit your checkout details"
                      description="Complete the checkout form. The system creates an order reference and generates a payment request for the applicable order amount."
                    />

                    <StepItem
                      number="02"
                      title="Complete the UPI payment"
                      description="Approve the payment using your UPI application. The supplied checkout process has a payment-request validity window of 30 minutes."
                    />

                    <StepItem
                      number="03"
                      title="Check the payment status"
                      description="Return to the payment screen and use the payment-status check option, if provided. The payment status should be verified with the gateway before the order is confirmed."
                    />

                    <StepItem
                      number="04"
                      title="Receive order confirmation"
                      description="After successful verification, the order can be marked as confirmed. Keep your order ID for future payment or order-related enquiries."
                    />
                  </div>

                  <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <Receipt size={21} className="text-[#16834b]" />
                      <h3 className="font-bold text-[#073d27]">
                        Keep your order reference
                      </h3>
                    </div>

                    <p className="text-sm text-gray-600 leading-7">
                      Your order ID is an important reference for payment
                      confirmation, failed transactions, refunds and
                      customer-support requests. Keep your UPI transaction
                      reference (UTR) as well.
                    </p>
                  </div>
                </section>

                {/* 03 PENDING */}
                <section id="pending" className="scroll-mt-28">
                  <SectionHeading
                    number="03"
                    title="Pending payments"
                    icon={<Clock size={22} />}
                  />

                  <p>
                    A UPI payment may remain pending temporarily while the bank
                    and UPI network process the transaction. A pending status
                    does not necessarily mean that the payment has failed.
                  </p>

                  <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <AlertTriangle size={21} className="text-amber-600" />
                      <h3 className="font-bold text-amber-900">
                        Do not pay twice immediately
                      </h3>
                    </div>

                    <p className="text-sm text-amber-900 leading-7">
                      If your payment is pending, wait briefly and check its
                      status again. Avoid making another payment until the first
                      transaction has been checked.
                    </p>
                  </div>

                  <div className="space-y-4 mt-6">
                    <PolicyPoint
                      title="Payment still pending"
                      description="Check the transaction status again after a short interval using the available payment-status option."
                    />

                    <PolicyPoint
                      title="Pending after the payment window"
                      description="If the payment remains pending after the stated 30-minute request window and your account has not been debited, you may place the order again after checking the transaction status."
                    />

                    <PolicyPoint
                      title="Account debited but order not confirmed"
                      description="Contact our support team with your order ID and UPI transaction reference (UTR). We can review the transaction and coordinate reconciliation with the payment gateway."
                    />
                  </div>

                  <p className="mt-5 text-sm text-gray-500 leading-7">
                    A payment should not be treated as failed or successful
                    solely on the basis of a temporary screen message. Final
                    status depends on transaction verification.
                  </p>
                </section>

                {/* 04 FAILED */}
                <section id="failed" className="scroll-mt-28">
                  <SectionHeading
                    number="04"
                    title="Failed payments and auto-reversal"
                    icon={<RefreshCw size={22} />}
                  />

                  <p>
                    If a UPI transaction fails, the order may remain
                    unconfirmed. If your bank has debited the amount for a
                    failed transaction, the reversal is generally processed
                    through the bank or payment network.
                  </p>

                  <div className="mt-6 border border-gray-200 rounded-xl p-5">
                    <h3 className="font-bold text-[#073d27] mb-3">
                      Common reasons for payment failure
                    </h3>

                    <div className="grid sm:grid-cols-2 gap-3">
                      {[
                        "Incorrect UPI PIN",
                        "Daily UPI transaction limit reached",
                        "Insufficient bank balance",
                        "Bank or UPI network outage",
                      ].map((reason) => (
                        <div
                          key={reason}
                          className="flex items-start gap-3 bg-[#f7faf7] p-3 rounded-lg"
                        >
                          <AlertTriangle
                            size={17}
                            className="text-amber-600 mt-0.5 shrink-0"
                          />
                          <p className="text-sm text-gray-700">{reason}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 bg-[#f2f8f2] border border-green-100 rounded-xl p-5">
                    <h3 className="font-bold text-[#073d27] mb-2">
                      Reversal timeline
                    </h3>

                    <p className="text-sm text-gray-600 leading-7">
                      The original policy states that failed-payment reversals
                      usually take 5–7 working days. Actual reversal timing
                      depends on your bank and the payment network.
                    </p>
                  </div>

                  <p className="mt-5">
                    If the amount has not been reversed after the expected
                    period, contact us with your UTR so that the transaction can
                    be followed up with the payment gateway and bank.
                  </p>
                </section>

                {/* 05 SECURITY */}
                <section id="security" className="scroll-mt-28">
                  <SectionHeading
                    number="05"
                    title="Security and data"
                    icon={<Lock size={22} />}
                  />

                  <div className="space-y-4">
                    <PolicyPoint
                      title="Never share your UPI PIN"
                      description="Your UPI PIN should be entered only in your authorised UPI application. Shubhvika will never ask you to disclose your UPI PIN."
                    />

                    <PolicyPoint
                      title="Bank and card details"
                      description="Do not share your bank passwords, card security details, OTPs or other confidential payment credentials with anyone claiming to represent our business."
                    />

                    <PolicyPoint
                      title="Payment information"
                      description="The payment request may use order-related information such as order reference, amount, name, email address and mobile number, subject to the actual payment integration."
                    />

                    <PolicyPoint
                      title="Fraud prevention"
                      description="We will never ask you to approve a payment to receive a refund. Report suspicious calls, messages or payment requests to our customer-support number."
                    />
                  </div>

                  <div className="mt-6 bg-red-50 border border-red-100 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <ShieldCheck size={21} className="text-red-600" />
                      <h3 className="font-bold text-red-900">
                        Payment Safety Warning
                      </h3>
                    </div>

                    <p className="text-sm text-red-900 leading-7">
                      Never share your UPI PIN or OTP with anyone. You do not
                      need to enter your UPI PIN to receive a refund. Contact
                      +91 8954176451 if you suspect fraud involving our
                      business.
                    </p>
                  </div>

                  <div className="mt-5">
                    <Link
                      to="/privacy"
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#16834b] hover:underline"
                    >
                      Read our Privacy Policy
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                </section>

                {/* 06 INVOICES */}
                <section id="invoice" className="scroll-mt-28">
                  <SectionHeading
                    number="06"
                    title="Pricing, GST and invoices"
                    icon={<Receipt size={22} />}
                  />

                  <div className="bg-[#f2f8f2] border border-green-100 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <IndianRupee size={23} className="text-[#16834b]" />
                      <h3 className="font-bold text-[#073d27]">
                        Pricing and Currency
                      </h3>
                    </div>

                    <p className="text-gray-700 leading-7">
                      Prices displayed on the marketplace are in Indian Rupees
                      (INR). Applicable taxes and charges should be shown during
                      checkout before you confirm your order.
                    </p>
                  </div>

                  <h3 className="font-bold text-[#073d27] mt-6 mb-3">
                    Business GST registrations
                  </h3>

                  <div className="space-y-3">
                    <GSTCard
                      title="Rajasthan Registration"
                      gstin="08IIPPP7537C1Z0"
                      address="Shop No. SS-53, Rajdhani Krishi Mandi, Sikar Road, Kukar Kheda, Jaipur, Rajasthan – 302013."
                    />

                    <GSTCard
                      title="Delhi Registration"
                      gstin="07IIPPP7537C1ZQ"
                      address="Ground Floor, 6670, Balmiki Mandir, Nabi Karim Road, Nabi Karim, New Delhi, Central Delhi – 110055."
                    />
                  </div>

                  <p className="mt-5">
                    Applicable tax invoices should be issued for confirmed
                    orders in accordance with GST requirements and the relevant
                    business registration.
                  </p>

                  <p className="mt-4">
                    If you require an invoice containing your business name and
                    GSTIN, provide the correct details during checkout, where
                    supported, or contact us before dispatch.
                  </p>

                  <div className="mt-5 bg-amber-50 border border-amber-200 rounded-xl p-5">
                    <p className="text-sm text-amber-900 leading-7">
                      GSTIN and invoice details should be verified against the
                      actual seller entity and the applicable place of supply
                      before publishing.
                    </p>
                  </div>
                </section>

                {/* 07 REFUNDS */}
                <section id="refunds" className="scroll-mt-28">
                  <SectionHeading
                    number="07"
                    title="Refunds"
                    icon={<RefreshCw size={22} />}
                  />

                  <p>
                    Refunds may arise from approved order cancellations,
                    eligible return claims, failed deliveries or other approved
                    adjustments.
                  </p>

                  <div className="space-y-4 mt-6">
                    <PolicyPoint
                      title="Original payment method"
                      description="Refunds are intended to be processed to the original payment method, subject to the payment gateway's capabilities and applicable payment rules."
                    />

                    <PolicyPoint
                      title="Expected refund timeline"
                      description="The supplied policy states that refunds normally reach customers within 7–10 working days. Actual timing may depend on the payment gateway and bank."
                    />

                    <PolicyPoint
                      title="Refund tracking"
                      description="If the refund has not arrived within the expected period, contact customer support with your order ID and UPI transaction reference."
                    />
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <InlinePolicyLink
                      to="/return-refund-policy"
                      label="Return & Refund Policy"
                    />

                    <InlinePolicyLink
                      to="/cancellation-policy"
                      label="Cancellation Policy"
                    />
                  </div>
                </section>

                {/* 08 HELP */}
                <section id="help" className="scroll-mt-28">
                  <SectionHeading
                    number="08"
                    title="Payment help"
                    icon={<Headphones size={22} />}
                  />

                  <p>
                    For assistance with payment confirmation, pending
                    transactions, failed payments or refunds, contact our
                    customer-support team.
                  </p>

                  <div className="mt-6 bg-[#073d27] rounded-2xl p-6 md:p-8 text-white">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                        <Headphones size={25} className="text-[#a9ed78]" />
                      </div>

                      <div>
                        <h3 className="text-xl font-extrabold">
                          Payment Support
                        </h3>
                        <p className="text-gray-300 text-sm">
                          Shubhvika
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <a
                        href="tel:+919650300157"
                        className="flex items-center gap-3 hover:text-[#a9ed78]"
                      >
                        <Phone size={19} />
                        +91 8954176451                      </a>

                      <a
                        href="mailto:himaanixtrading@gmail.com?subject=Payment%20Assistance"
                        className="flex items-center gap-3 break-all hover:text-[#a9ed78]"
                      >
                        <Mail size={19} />
                        shubhvikatrading@gmail.com                      </a>
                    </div>

                    <p className="text-sm text-gray-300 mt-5">
                      Monday – Saturday, 9:00 AM – 6:00 PM
                    </p>

                    <div className="mt-6 border-t border-white/20 pt-5">
                      <h4 className="font-bold mb-3">
                        Keep these details ready
                      </h4>

                      <ul className="space-y-2 text-sm text-gray-300">
                        <li>• Order ID</li>
                        <li>• UPI transaction reference (UTR)</li>
                        <li>• Payment date and amount</li>
                        <li>
                          • Screenshot of transaction status, if available
                        </li>
                      </ul>
                    </div>

                    <a
                      href="mailto:himaanixtrading@gmail.com?subject=Payment%20Assistance"
                      className="inline-flex items-center gap-2 mt-6 bg-[#a9ed78] text-[#073d27] px-5 py-3 rounded-lg font-bold hover:bg-white transition"
                    >
                      <Mail size={18} />
                      Contact Support
                    </a>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-bold text-[#073d27] mb-3">
                      Related help
                    </h3>

                    <div className="flex flex-wrap gap-3">
                      <InlinePolicyLink
                        to="/grievance-redressal"
                        label="Grievance Redressal"
                      />

                      <InlinePolicyLink to="/contact" label="Contact Us" />

                      <InlinePolicyLink to="/faqs" label="FAQs" />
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
                    <PolicyLink
                      to="/cancellation-policy"
                      label="Cancellation Policy"
                    />
                    <PolicyLink
                      to="/grievance-redressal"
                      label="Grievance Redressal"
                    />
                    <PolicyLink to="/disclaimer" label="Disclaimer" />
                  </div>
                </section>

                {/* FINAL NOTE */}
                <div className="bg-[#f2f8f2] border border-green-100 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <ShieldCheck size={25} className="text-[#16834b]" />

                    <h3 className="font-extrabold text-[#073d27] text-lg">
                      Shop with Payment Awareness
                    </h3>
                  </div>

                  <p className="text-gray-600 text-sm leading-7">
                    Always verify the payment status before making another
                    payment. Keep your order ID and UPI transaction reference
                    safe, and never share your UPI PIN or OTP with anyone.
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

function PolicyPoint({ title, description }) {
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

function GSTCard({ title, gstin, address }) {
    return (
        <div className="border border-gray-200 rounded-xl p-5">
            <h4 className="font-bold text-[#073d27] mb-2">
                {title}
            </h4>

            <p className="text-sm text-gray-600 mb-2">
                <span className="font-bold text-gray-700">GSTIN:</span>{' '}
                {gstin}
            </p>

            <p className="text-sm text-gray-600 leading-6">
                {address}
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
