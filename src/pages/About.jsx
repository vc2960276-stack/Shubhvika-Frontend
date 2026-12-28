import { Link } from "react-router-dom";
import {
  ArrowRight,
  Leaf,
  Wheat,
  ShieldCheck,
  Package,
  Handshake,
  Target,
  Eye,
  CheckCircle2,
  Phone,
  Mail,
} from "lucide-react";

const container = "mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10";
const button =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#164b20] px-6 py-3 font-bold text-white transition hover:bg-[#0d3416] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#659521]";

const categories = [
  "Rice",
  "Wheat",
  "Pulses",
  "Millets",
  "Grains",
  "Oilseeds",
  "Spices",
  "Flour",
];

const principles = [
  {
    icon: ShieldCheck,
    title: "Quality First",
    text: "We prioritize product specifications, quality requirements and clear information so that buyers can make informed decisions.",
  },
  {
    icon: Wheat,
    title: "Agricultural Variety",
    text: "Our catalogue brings together a range of food grains, pulses, millets, oilseeds, spices and flour for different purchasing needs.",
  },
  {
    icon: Package,
    title: "Bulk & Wholesale",
    text: "We welcome enquiries from retailers, wholesalers, distributors and businesses seeking agricultural commodities.",
  },
  {
    icon: Handshake,
    title: "Customer Focus",
    text: "We aim to understand your requirements and communicate clearly about product availability, quantities and supply options.",
  },
];

const steps = [
  {
    title: "Explore Products",
    text: "Browse the commodity categories and identify the products you need.",
  },
  {
    title: "Share Requirements",
    text: "Tell us about your preferred variety, quantity, specifications and delivery location.",
  },
  {
    title: "Discuss Supply",
    text: "Contact our team to confirm availability, commercial terms and delivery arrangements.",
  },
];

function Photo({ tile, label, className = "" }) {
  const x = (tile % 4) * (100 / 3);
  const y = Math.floor(tile / 4) * (100 / 3);
  return (
    <div
      role="img"
      aria-label={label}
      className={`aspect-[3/2] w-full bg-[#e5e5d8] bg-no-repeat ${className}`}
      style={{
        backgroundImage: 'url("/products.png")',
        backgroundSize: "400% 400%",
        backgroundPosition: `${x}% ${y}%`,
      }}
    />
  );
}

function Heading({ children, subtitle }) {
  return (
    <div className="mb-10 text-center">
      <div className="flex items-center justify-center gap-3 sm:gap-5">
        <span
          aria-hidden="true"
          className="hidden h-px w-16 bg-[#99c942] sm:block"
        />
        <h2 className="font-serif text-3xl font-bold leading-tight text-[#133e20] md:text-4xl">
          {children}
        </h2>
        <span
          aria-hidden="true"
          className="hidden h-px w-16 bg-[#99c942] sm:block"
        />
      </div>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-[#485345]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default function About() {
  return (
    <main className="bg-white text-[#17251b]">
      {/* Hero */}
      <section className="relative isolate flex min-h-[360px] items-center overflow-hidden bg-[#174b20] md:min-h-[440px]">
        <img
          src="/hero.png"
          alt="Rice and wheat fields at sunrise"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b321b]/95 via-[#0b321b]/70 to-[#0b321b]/15" />
        <div className={`${container} w-full py-14 text-white md:py-20`}>
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-sm text-green-100"
          >
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">About Us</span>
          </nav>
          <div className="max-w-3xl border-l-4 border-[#a9ed78] pl-5 md:pl-7">
            <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              About <span className="text-[#d1f079]">Shubhvika</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-green-50 sm:text-xl">
              Connecting agricultural commodities with the needs of businesses
              and buyers.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-lg bg-[#d0ee7d] px-6 py-3 font-bold text-[#133e20] transition hover:bg-white"
              >
                Explore Products <ArrowRight size={19} />
              </Link>
              <Link
                to="/contact"
                className="rounded-lg border border-white px-6 py-3 font-bold text-white transition hover:bg-white/15"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Company introduction */}
      <section
        className={`${container} grid items-center gap-8 py-12 md:grid-cols-2 lg:gap-14 lg:py-16`}
      >
        <Photo
          tile={14}
          label="Illustration of grain sacks and agricultural storage"
          className="rounded-2xl shadow-md"
        />
        <div>
          <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#497d31]">
            <Leaf size={20} /> Who We Are
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-[#143b20] md:text-4xl">
            Agriculture at the Heart of Our Business
          </h2>
          <div className="mb-5 mt-3 h-1 w-14 rounded-full bg-[#8bbd35]" />
          <p className="text-base leading-8 text-[#41493d] md:text-lg">
            Shubhvika is an agricultural commodity trading brand focused on food
            grains and agricultural products. Our catalogue includes rice,
            wheat, pulses, millets, grains, oilseeds, spices and flour.
          </p>
          <p className="mt-3 text-base leading-8 text-[#41493d] md:text-lg">
            We aim to make it easier for individuals, retailers, distributors
            and wholesale buyers to explore agricultural commodities and discuss
            requirements. Our approach is centered on product variety, clear
            communication and quality-focused supply.
          </p>
          <Link to="/products" className={`${button} mt-6`}>
            View Product Catalogue <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="bg-[#f5f7ef] py-12 lg:py-16">
        <div className={container}>
          <Heading>Our Mission &amp; Vision</Heading>
          <div className="grid gap-5 md:grid-cols-2">
            {[
              {
                Icon: Target,
                title: "Our Mission",
                text: "To help buyers find agricultural commodities suited to their requirements, with a focus on product quality, straightforward enquiries and dependable communication.",
              },
              {
                Icon: Eye,
                title: "Our Vision",
                text: "To become a preferred agricultural trading partner by building lasting relationships, expanding our product range and encouraging responsible agricultural commerce.",
              },
            ].map(({ Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#dce8d2] bg-white p-7 shadow-sm md:p-9"
              >
                <div className="inline-flex rounded-xl bg-[#e6efd5] p-4 text-[#3e721c]">
                  <Icon size={30} />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-bold text-[#143b20]">
                  {title}
                </h3>
                <p className="mt-3 leading-8 text-[#485345]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Product category links */}
      <section className={`${container} py-12 lg:py-16`}>
        <Heading subtitle="Explore our agricultural commodity catalogue and enquire about your preferred products.">
          What We Offer
        </Heading>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
          {categories.map((name, index) => (
            <Link
              key={name}
              to={`/products?category=${encodeURIComponent(name)}`}
              className="group overflow-hidden rounded-xl bg-[#f3efe3] shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Photo tile={index} label={name} />
              <div className="flex items-center justify-between px-4 py-4">
                <span className="font-serif text-lg font-bold text-[#143b20]">
                  {name}
                </span>
                <ArrowRight size={19} className="text-[#497d31]" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#f5f7ef] py-12 lg:py-16">
        <div className={container}>
          <Heading>Our Core Values</Heading>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {principles.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#e0ead9] bg-white p-6 shadow-sm"
              >
                <div className="inline-flex rounded-xl bg-[#e6efd5] p-3 text-[#3e721c]">
                  <Icon size={27} />
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold text-[#143b20]">
                  {title}
                </h3>
                <p className="mt-3 text-base leading-7 text-[#485345]">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How to buy */}
      <section
        className={`${container} grid items-center gap-8 py-12 md:grid-cols-2 lg:gap-14 lg:py-16`}
      >
        <div>
          <h2 className="font-serif text-3xl font-bold text-[#143b20] md:text-4xl">
            From Product Selection to Supply Enquiry
          </h2>
          <div className="mt-6 space-y-5">
            {steps.map(({ title, text }) => (
              <div key={title} className="flex items-start gap-3">
                <CheckCircle2
                  size={23}
                  className="mt-1 shrink-0 text-[#497d31]"
                />
                <div>
                  <h3 className="font-bold text-[#143b20]">{title}</h3>
                  <p className="mt-1 leading-7 text-[#485345]">{text}</p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/contact" className={`${button} mt-7`}>
            Send an Enquiry <ArrowRight size={18} />
          </Link>
        </div>
        <Photo
          tile={15}
          label="Hands holding golden agricultural grains"
          className="rounded-2xl shadow-md"
        />
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden bg-[#174b20] py-12 text-white">
        <div className="absolute inset-0 -z-20 bg-[url('/hero.png')] bg-cover bg-center" />
        <div className="absolute inset-0 -z-10 bg-[#123e20]/90" />
        <div
          className={`${container} flex flex-col items-start justify-between gap-7 md:flex-row md:items-center`}
        >
          <div>
            <h2 className="font-serif text-3xl font-bold md:text-4xl">
              Let's Grow Together
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-green-50">
              Contact Shubhvika for product information, bulk requirements and
              agricultural commodity enquiries.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <a
                href="tel:+918954176451"
                className="inline-flex items-center gap-2 hover:underline"
              >
                <Phone size={17} /> +91 8954176451
              </a>
              <a
                href="mailto:shubhvikatrading@gmail.com"
                className="inline-flex items-center gap-2 break-all hover:underline"
              >
                <Mail size={17} /> shubhvikatrading@gmail.com
              </a>
            </div>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-7 py-4 font-bold text-[#164b20] transition hover:bg-[#e6f4c8]"
          >
            Bulk Enquiry <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
