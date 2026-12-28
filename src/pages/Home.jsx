import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Leaf,
  ShieldCheck,
  Package,
  Wheat,
  Phone,
  Mail,
} from "lucide-react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

const ASSETS = "";
const CATEGORIES = [
  "Rice",
  "Wheat",
  "Pulses",
  "Millets",
  "Grains",
  "Oilseeds",
  "Spices",
  "Flour",
];
const FEATURED = [
  { name: "1121 Basmati Rice", tile: 8 },
  { name: "Sona Masoori Rice", tile: 9 },
  { name: "Sharbati Wheat", tile: 10 },
  { name: "Toor Dal", tile: 11 },
  { name: "Ragi", tile: 12 },
  { name: "Yellow Maize", tile: 13 },
];

const container = "mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10";
const primaryButton =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#164b20] px-6 py-3 font-bold text-white transition hover:bg-[#0d3416] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#659521]";

function Photo({ tile, label, className = "" }) {
  const x = (tile % 4) * (100 / 3);
  const y = Math.floor(tile / 4) * (100 / 3);
  return (
    <div
      role="img"
      aria-label={label}
      className={`bg-[#e5e5d8] bg-no-repeat ${className}`}
      style={{
        backgroundImage: `url("${ASSETS}/products.png")`,
        backgroundSize: "400% 400%",
        backgroundPosition: `${x}% ${y}%`,
      }}
    />
  );
}

function Heading({ children }) {
  return (
    <div className="mb-8 flex items-center justify-center gap-4 text-center sm:gap-6">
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
  );
}

function Hero() {
  return (
    <section className="relative isolate flex min-h-[430px] items-center overflow-hidden bg-[#e9e9bb] md:min-h-[500px]">
      <img
        src={`${ASSETS}/hero.png`}
        alt="Green rice fields and golden wheat at sunrise"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        fetchPriority="high"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#fff7db]/95 via-[#fff7db]/65 to-transparent" />
      <div className={`${container} w-full py-16 md:py-20`}>
        <div className="max-w-[700px] border-l-4 border-[#93c83d] pl-5 md:pl-7">
          <h1 className="font-serif text-4xl font-bold leading-[1.07] tracking-tight text-[#123e20] sm:text-5xl lg:text-7xl">
            From Indian Farms
            <br className="hidden sm:block" /> to the World
          </h1>
          <p className="mt-5 max-w-lg text-lg font-medium leading-relaxed text-[#1c2819] sm:text-xl">
            Rice, Wheat, Pulses &amp; Premium Agricultural Commodities
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/products" className={primaryButton}>
              Explore Products <ArrowRight size={19} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border-2 border-[#164b20] bg-white/85 px-6 py-3 font-bold text-[#164b20] transition hover:bg-white"
            >
              Bulk Enquiry
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    let active = true;
    api
      .get("/products?featured=true&limit=6")
      .then(({ data }) => {
        if (!active) return;
        const items = Array.isArray(data?.items) ? data.items : [];
        // Avoid showing unrelated legacy farm-input products.
        const valid = items.filter((p) => {
          const category =
            typeof p.category === "string"
              ? p.category
              : p.category?.name || "";
          return CATEGORIES.some(
            (c) => c.toLowerCase() === category.toLowerCase(),
          );
        });
        setFeatured(valid.slice(0, 6));
      })
      .catch(() => {
        if (active) setFeatured([]);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="bg-white text-[#17251b]">
      <Hero />

      <section className={`${container} py-12 lg:py-16`}>
        <Heading>Product Categories</Heading>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
          {CATEGORIES.map((category, tile) => (
            <Link
              key={category}
              to={`/products?category=${encodeURIComponent(category)}`}
              className="group overflow-hidden rounded-xl bg-[#f3efe3] shadow-sm ring-1 ring-[#174b20]/5 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Photo
                tile={tile}
                label={category}
                className="aspect-[3/2] w-full"
              />
              <div className="flex items-center justify-between gap-2 px-3 py-4 sm:px-5">
                <h3 className="font-serif text-lg font-bold text-[#143b20] sm:text-xl">
                  {category}
                </h3>
                <span className="rounded-full bg-[#e1eccd] p-2 text-[#194b26] group-hover:bg-[#b9e366]">
                  <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#f7f8f0] py-12 lg:py-16">
        <div className={container}>
          <Heading>Featured Products</Heading>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
            {FEATURED.map((product) => (
              <article
                key={product.name}
                className="flex flex-col overflow-hidden rounded-xl bg-white p-2 shadow-sm ring-1 ring-[#174b20]/5 transition hover:shadow-lg"
              >
                <Photo
                  tile={product.tile}
                  label={product.name}
                  className="aspect-[3/2] w-full rounded-lg"
                />
                <div className="flex flex-1 flex-col items-center gap-3 px-2 pb-3 pt-4 text-center">
                  <h3 className="flex flex-1 items-center font-serif text-lg font-bold leading-tight text-[#143b20]">
                    {product.name}
                  </h3>
                  <Link
                    to={`/contact?product=${encodeURIComponent(product.name)}`}
                    className="inline-flex w-full items-center justify-center gap-1 rounded-md bg-[#236b16] px-2 py-2 text-sm font-bold text-white transition hover:bg-[#164b20]"
                  >
                    Enquire Now <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link className={primaryButton} to="/products">
              View All Products <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {featured.length > 0 && (
        <section className={`${container} py-12 lg:py-16`}>
          <Heading>Shop Our Catalogue</Heading>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product._id || product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      <section
        className={`${container} grid items-center gap-8 py-12 md:grid-cols-2 lg:gap-14 lg:py-16`}
      >
        <Photo
          tile={14}
          label="Agricultural grains and sacks in a warehouse"
          className="aspect-[3/2] w-full rounded-2xl shadow-md"
        />
        <div>
          <span className="mb-3 inline-flex items-center gap-2 font-bold uppercase tracking-wider text-[#497d31]">
            <Leaf size={20} /> Shubhvika Agriculture
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#143b20] md:text-4xl">
            About Shubhvika
          </h2>
          <div className="mb-5 mt-3 h-1 w-14 rounded-full bg-[#8bbd35]" />
          <p className="text-base leading-8 text-[#41493d] md:text-lg">
            Shubhvika offers a range of agricultural commodities including rice,
            wheat, pulses, millets, grains, oilseeds, spices and flour. Our
            catalogue is designed for retail, wholesale and bulk enquiries.
          </p>
          <p className="mt-3 text-base leading-8 text-[#41493d] md:text-lg">
            Get in touch to discuss your requirements, product specifications,
            availability and supply options.
          </p>
          <Link to="/about" className={`${primaryButton} mt-6`}>
            Learn More <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="bg-[#f5f7ef] py-12">
        <div className={container}>
          <Heading>Quality &amp; Supply</Heading>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                Icon: ShieldCheck,
                title: "Quality Focus",
                text: "Discuss your product quality and specification requirements.",
              },
              {
                Icon: Package,
                title: "Bulk Supply",
                text: "Enquire about wholesale and bulk purchase requirements.",
              },
              {
                Icon: Wheat,
                title: "Product Variety",
                text: "Explore a wide range of agricultural commodity categories.",
              },
            ].map(({ Icon, title, text }) => (
              <div
                key={title}
                className="flex items-center gap-4 rounded-xl bg-white p-5"
              >
                <div className="shrink-0 rounded-full bg-[#e5efd4] p-4 text-[#3e721c]">
                  <Icon size={30} />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#143b20]">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#485345]">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#174b20] py-12 text-white">
        <div
          className={`${container} flex flex-col items-start justify-between gap-7 md:flex-row md:items-center`}
        >
          <div>
            <h2 className="font-serif text-3xl font-bold md:text-4xl">
              Looking for Agricultural Products?
            </h2>
            <p className="mt-3 text-base text-[#e2eed9]">
              Get in touch for bulk requirements, product details and supply
              enquiries.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <a
                href="tel:+918954176451"
                className="inline-flex items-center gap-2 hover:underline"
              >
                <Phone size={16} /> +91 8954176451
              </a>
              <a
                href="mailto:shubhvikatrading@gmail.com"
                className="inline-flex items-center gap-2 break-all hover:underline"
              >
                <Mail size={16} /> shubhvikatrading@gmail.com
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
