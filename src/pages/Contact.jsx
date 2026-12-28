import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  ArrowRight,
  Leaf,
  UserRound,
  Package,
} from "lucide-react";
import api from "../services/api";

const PHONE = "+91 8954176451";
const EMAIL = "shubhvikatrading@gmail.com";
const ADDRESS =
  "Shop SS-70, Krishi Upaj Mandi Kukar Kheda, Sikar Road, Rajdhani Mandi Prangan, Jaipur, Rajasthan – 302013";
const emptyForm = { name: "", email: "", phone: "", subject: "", message: "" };
const inputClass =
  "mt-2 w-full rounded-lg border border-[#dce5d7] bg-[#f8faf6] px-4 py-3 text-base text-[#17251b] outline-none transition focus:border-[#497d31] focus:ring-2 focus:ring-[#497d31]/20";

const contacts = [
  { Icon: Phone, title: "Call Us", value: PHONE, href: "tel:+918954176451" },
  { Icon: Mail, title: "Email Us", value: EMAIL, href: `mailto:${EMAIL}` },
  { Icon: MapPin, title: "Registered Office", value: ADDRESS },
  {
    Icon: Clock,
    title: "Working Hours",
    value: "Monday – Saturday: 9:00 AM – 6:00 PM",
    detail: "Sunday closed",
  },
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const product = (searchParams.get("product") || "").trim().slice(0, 150);
  const [form, setForm] = useState({
    ...emptyForm,
    subject: product ? `Product enquiry: ${product}` : "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (product) {
      setForm((current) => ({
        ...current,
        subject: `Product enquiry: ${product}`,
      }));
    }
  }, [product]);

  function change(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    if (loading) return;
    const payload = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [key, value.trim()]),
    );
    if (!payload.name || !payload.email || !payload.message) {
      setStatus({
        type: "error",
        message: "Please enter your name, email and enquiry message.",
      });
      return;
    }
    setLoading(true);
    setStatus({ type: "pending", message: "Sending your enquiry..." });
    try {
      const { data } = await api.post("/enquiries", payload);
      setStatus({
        type: "success",
        message:
          data?.message ||
          "Thank you! Your enquiry has been sent successfully.",
      });
      setForm({
        ...emptyForm,
        subject: product ? `Product enquiry: ${product}` : "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.response?.data?.message ||
          "Unable to send your enquiry. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-white text-[#17251b]">
      {/* Page hero */}
      <section className="relative isolate flex min-h-[310px] items-center overflow-hidden bg-[#174b20] md:min-h-[380px]">
        <img
          src="/hero.png"
          alt="Agricultural fields at sunrise"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b321b]/95 via-[#0b321b]/70 to-[#0b321b]/20" />
        <div className="mx-auto w-full max-w-[1440px] px-4 py-14 text-white sm:px-6 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-sm text-green-100"
          >
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact Us</span>
          </nav>
          <div className="max-w-3xl border-l-4 border-[#a9ed78] pl-5 md:pl-7">
            <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Contact <span className="text-[#d1f079]">Shubhvika</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-green-50 md:text-xl">
              Get in touch for rice, wheat, pulses, agricultural commodities and
              bulk supply enquiries.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8f3] py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1440px] items-start gap-6 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 lg:px-10">
          {/* Contact information */}
          <aside className="rounded-2xl bg-[#174b20] p-6 text-white shadow-md sm:p-8 lg:p-10">
            <div className="flex items-center gap-2 text-sm font-bold text-[#d1f079]">
              <Leaf size={19} /> Shubhvika Agriculture
            </div>
            <h2 className="mt-4 font-serif text-3xl font-bold leading-tight">
              Let's Discuss Your Requirements
            </h2>
            <p className="mt-3 text-base leading-7 text-green-50">
              Contact us for product details, availability, wholesale orders and
              business enquiries.
            </p>

            <div className="mt-6 border-t border-white/20 pt-5 text-sm leading-7 text-green-50">
              <p className="text-base font-bold text-white">
                Himaanix Trading Private Limited
              </p>
              <p>Parent company of Shubhvika</p>
              <p>GSTIN: 08AAICH8742H1Z8</p>
            </div>

            <div className="mt-6 space-y-3">
              {contacts.map(({ Icon, title, value, href, detail }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 rounded-xl bg-white/10 p-4"
                >
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-white/20 text-[#d1f079]">
                    <Icon size={21} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-green-100">
                      {title}
                    </h3>
                    {href ? (
                      <a
                        href={href}
                        className="mt-1 block break-words text-base font-bold text-white hover:underline"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 break-words text-base leading-6 text-white">
                        {value}
                      </p>
                    )}
                    {detail && (
                      <p className="mt-1 text-sm text-green-100">{detail}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-white/20 bg-white/5 p-4">
              <h3 className="flex items-center gap-2 font-bold text-[#d1f079]">
                <UserRound size={20} /> Grievance Officer
              </h3>
              <p className="mt-3 font-bold">Shubham</p>
              <p className="mt-1">
                <a href="tel:+918954176451" className="hover:underline">
                  {PHONE}
                </a>
              </p>
              <a
                href={`mailto:${EMAIL}?subject=Grievance`}
                className="mt-1 block break-all text-sm text-green-100 hover:underline"
              >
                {EMAIL}
              </a>
              <Link
                to="/grievance-redressal"
                className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#d1f079] hover:underline"
              >
                Grievance Redressal <ArrowRight size={15} />
              </Link>
            </div>
          </aside>

          {/* Enquiry form */}
          <form
            onSubmit={submit}
            aria-busy={loading}
            className="grid gap-5 rounded-2xl border border-[#e0ead9] bg-white p-6 shadow-sm sm:grid-cols-2 sm:p-8 lg:p-10"
          >
            <div className="sm:col-span-2">
              <h2 className="font-serif text-3xl font-bold text-[#143b20] md:text-4xl">
                Send an Enquiry
              </h2>
              <div className="mt-3 h-1 w-14 rounded-full bg-[#8bbd35]" />
              <p className="mt-4 text-base leading-7 text-[#485345]">
                Share your contact information and let us know your product or
                bulk order requirements.
              </p>
              {product && (
                <div className="mt-5 flex items-center gap-3 rounded-lg border border-[#dce8d2] bg-[#f4f8ee] p-4 text-[#174b20]">
                  <Package size={22} className="shrink-0" />
                  <div>
                    <span className="text-sm">Selected product</span>
                    <p className="font-bold">{product}</p>
                  </div>
                </div>
              )}
            </div>

            <label className="text-sm font-semibold text-[#263c29]">
              Full Name *
              <input
                required
                autoComplete="name"
                name="name"
                value={form.name}
                onChange={change}
                placeholder="Your full name"
                className={inputClass}
              />
            </label>
            <label className="text-sm font-semibold text-[#263c29]">
              Email Address *
              <input
                required
                autoComplete="email"
                type="email"
                name="email"
                value={form.email}
                onChange={change}
                placeholder="you@example.com"
                className={inputClass}
              />
            </label>
            <label className="text-sm font-semibold text-[#263c29]">
              Phone Number
              <input
                type="tel"
                autoComplete="tel"
                name="phone"
                value={form.phone}
                onChange={change}
                placeholder="Your mobile number"
                className={inputClass}
              />
            </label>
            <label className="text-sm font-semibold text-[#263c29]">
              Subject
              <input
                name="subject"
                value={form.subject}
                onChange={change}
                placeholder="Product or bulk enquiry"
                className={inputClass}
              />
            </label>
            <label className="text-sm font-semibold text-[#263c29] sm:col-span-2">
              Your Message *
              <textarea
                required
                rows={7}
                name="message"
                value={form.message}
                onChange={change}
                placeholder="Please mention product name, quantity, preferred specifications and delivery location..."
                className={`${inputClass} resize-y`}
              />
            </label>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#164b20] px-7 py-3 font-bold text-white transition hover:bg-[#0d3416] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Enquiry"}{" "}
                {!loading && <Send size={18} />}
              </button>
              <span className="text-sm text-[#576252]">* Required fields</span>
            </div>
            {status.message && (
              <p
                role="status"
                aria-live="polite"
                className={`rounded-lg p-3 text-sm font-medium sm:col-span-2 ${status.type === "success" ? "bg-green-50 text-green-800" : status.type === "error" ? "bg-red-50 text-red-700" : "bg-gray-50 text-gray-700"}`}
              >
                {status.message}
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="bg-[#174b20] py-10 text-white">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-5 px-4 sm:px-6 md:flex-row md:items-center lg:px-10">
          <div>
            <h2 className="font-serif text-3xl font-bold">
              Need a Bulk Quote?
            </h2>
            <p className="mt-2 text-green-100">
              Discuss your agricultural product requirements directly with our
              team.
            </p>
          </div>
          <a
            href="tel:+918954176451"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-3 font-bold text-[#164b20] hover:bg-[#e6f4c8]"
          >
            <Phone size={18} /> {PHONE}
          </a>
        </div>
      </section>
    </main>
  );
}
