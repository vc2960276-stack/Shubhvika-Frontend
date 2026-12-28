import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Mail,
  Send,
  UserRound,
  Phone,
  Truck,
  ShieldCheck,
  Headset,
  IndianRupee,
  Clock,
  Leaf,
} from "lucide-react";

// ================= BRAND COLORS =================

const ACCENT = "#A9ED78";

// ================= SHOP LINKS =================

const shopLinks = [
  ["Seeds", "/products"],
  ["Traps & Repellents", "/products"],
  ["Farm Machinery", "/products"],
  ["All Categories", "/products"],
  ["Bulk & Institutional", "/bulk-order-terms"],
  ["Under ₹500", "/products"],
];

// ================= CUSTOMER LINKS =================

const customerLinks = [
  ["Track Order", "/contact"],
  ["Shipping & Delivery", "/shipping-policy"],
  ["Returns & Refunds", "/return-refund-policy"],
  ["Cancellations", "/cancellation-policy"],
  ["Payments", "/payment-policy"],
  ["FAQs", "/faq"],
  ["Contact Us", "/contact"],
];

// ================= COMPANY LINKS =================

const companyLinks = [
  ["About Shubhvika", "/about"],
  ["Business Profile (PDF)", "/about"],
  ["Management", "/about"],
  ["Quality Assurance", "/quality"],
  ["Careers", "/contact"],
  ["Bulk & Institutional", "/bulk-order-terms"],
];

// ================= POLICY LINKS =================

const policyLinks = [
  [
    ["Privacy policy", "/privacy"],
    ["Shipping policy", "/shipping-policy"],
    ["Cancellation policy", "/cancellation-policy"],
    ["Grievance redressal", "/grievance-redressal"],
    ["Disclaimer", "/disclaimer"],
    ["Seller policy", "/seller-policy"],
  ],
  [
    ["Terms of use", "/terms"],
    ["Return & refund policy", "/return-refund-policy"],
    ["Payment policy", "/payment-policy"],
    ["Cookie policy", "/cookie-policy"],
    ["Intellectual property", "/intellectual-property"],
    ["Bulk order terms", "/bulk-order-terms"],
  ],
];

// ================= FOOTER COMPONENT =================

export default function Footer() {
  const handleSubscribe = (e) => {
    e.preventDefault();

    const email = e.target.email.value.trim();

    if (!email) return;

    // Connect newsletter API here.
    alert("Thank you for subscribing!");

    e.target.reset();
  };

  return (
    <footer className="w-full overflow-hidden text-white">
      {/* ================= MAIN FOOTER ================= */}

      <div className="relative bg-[#08452C]">
        <div className="absolute right-0 top-0 opacity-[0.07] pointer-events-none">
          <Leaf size={200} />
        </div>

        <div className="max-w-[1800px] mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 pt-12 pb-10 relative z-10">
          {/* MAIN GRID */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.85fr_1fr_1fr_1.5fr] gap-x-8 xl:gap-x-10 gap-y-10">
            {/* COMPANY INFORMATION */}

            <div>
              <Link to="/" className="inline-flex mb-5">
                <img
                  src="/logo.png"
                  alt="Shubhvika"
                  className="w-[210px] h-[85px] object-contain"
                />
              </Link>

              <p className="text-gray-200 text-sm leading-7 max-w-sm mb-6">
                A trusted supplier of high-quality agricultural, horticultural
                and industrial products for farmers, gardeners and businesses
                across India.
              </p>

              <p className="text-sm text-gray-200 mb-4">
                <span className="font-bold text-white">
                  SHUBHVIKA TRADING COMPANY PRIVATE LIMITED
                </span>
              </p>

              {/* PHONE */}

              <a
                href="tel:+918954176451"
                className="flex items-center gap-3 text-sm font-bold text-white hover:text-[#A9ED78] transition mb-3"
              >
                <Phone size={18} className="text-[#A9ED78] shrink-0" />
                +91 8954176451
              </a>

              <p className="text-gray-300 text-xs ml-8 mb-4">
                Mon–Sat, 9:00 AM – 6:00 PM
              </p>

              {/* EMAIL */}

              <a
                href="mailto:shubhvikatrading@gmail.com"
                className="flex items-center gap-3 text-sm text-gray-100 hover:text-[#A9ED78] transition break-all"
              >
                <Mail size={18} className="text-[#A9ED78] shrink-0" />
                shubhvikatrading@gmail.com
              </a>

              {/* SOCIAL LINKS */}

              <div className="flex items-center gap-3 mt-7">
                <SocialLink href="https://www.facebook.com/" label="Facebook">
                  f
                </SocialLink>

                <SocialLink href="https://www.instagram.com/" label="Instagram">
                  ◎
                </SocialLink>

                <SocialLink href="https://www.youtube.com/" label="YouTube">
                  ▶
                </SocialLink>

                <SocialLink href="https://www.linkedin.com/" label="LinkedIn">
                  in
                </SocialLink>
              </div>
            </div>

            {/* SHOP */}

            <FooterColumn title="Shop" links={shopLinks} />

            {/* CUSTOMER SERVICE */}

            <FooterColumn title="Customer Service" links={customerLinks} />

            {/* COMPANY */}

            <FooterColumn title="Company" links={companyLinks} />

            {/* POLICIES */}

            <div>
              <FooterHeading title="Policies" />

              <div className="grid grid-cols-2 gap-x-5">
                {policyLinks.map((column, index) => (
                  <ul key={index} className="space-y-3">
                    {column.map(([label, path]) => (
                      <li key={label}>
                        <Link
                          to={path}
                          className="text-sm text-gray-100 hover:text-[#A9ED78] transition leading-6"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>

          {/* ================= NEWSLETTER ================= */}

          <div className="mt-10 border-t border-white/15 pt-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h3 className="text-lg font-extrabold text-white mb-2">
                  Stay Connected with Us
                </h3>

                <p className="text-sm text-gray-300 leading-6">
                  Subscribe to receive updates about new products, offers and
                  announcements.
                </p>
              </div>

              <form
                onSubmit={handleSubscribe}
                className="flex w-full lg:max-w-[430px] h-12 rounded-lg overflow-hidden bg-white"
              >
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Enter your email address"
                  aria-label="Your email address"
                  className="flex-1 min-w-0 px-4 text-sm text-gray-800 outline-none"
                />

                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="w-14 shrink-0 bg-[#A9ED78] hover:bg-white text-[#073D27] transition flex items-center justify-center"
                >
                  <Send size={20} />
                </button>
              </form>
            </div>
          </div>

          {/* ================= OFFICE INFORMATION ================= */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-9">
            {/* REGISTERED OFFICE */}

            <OfficeCard title="Registered Office" icon={<MapPin size={19} />}>
              <p>
                SECOND FLOOR 1285, GALI NO-11 SADARNALA ROAD Mandi Prangan,
                Delhi Sadar Bazar, North Delhi- 110006
              </p>

              <p className="text-gray-300 mt-2">CIN U47912DC2026PTC474222</p>
            </OfficeCard>

            {/* GRIEVANCE OFFICER */}

            <OfficeCard
              title="Grievance Officer"
              icon={<UserRound size={19} />}
            >
              <p className="font-bold text-white">Name: {"Shubham"}</p>
              <p className="text-gray-300 mt-2">Phone: {"8954176451"}</p>

              <a
                href="mailto:shubhvikatrading@gmail.com?subject=Grievance"
                className="block break-all hover:text-[#A9ED78] transition"
              >
                shubhvikatrading@gmail.com
              </a>
            </OfficeCard>
          </div>
        </div>
      </div>

      {/* ================= SERVICE HIGHLIGHTS ================= */}

      <div className="bg-[#F7FAF3] text-[#153D20]">
        <div className="max-w-[1600px] mx-auto px-5 md:px-8 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 py-7 gap-y-7">
            <ServiceItem
              icon={<Truck size={38} />}
              title="Pan India Delivery"
              subtitle="Safe & Fast Shipping"
            />

            <ServiceItem
              icon={<ShieldCheck size={38} />}
              title="Quality Assured"
              subtitle="Genuine & Reliable Products"
            />

            <ServiceItem
              icon={<IndianRupee size={38} />}
              title="Best Prices"
              subtitle="Competitive & Affordable"
            />

            <ServiceItem
              icon={<Headset size={38} />}
              title="Dedicated Support"
              subtitle="For All Your Queries"
            />
          </div>
        </div>
      </div>

      {/* ================= BOTTOM FOOTER ================= */}

      <div className="bg-[#063D26] border-t border-white/10">
        <div className="max-w-[1800px] mx-auto px-5 md:px-8 lg:px-10 xl:px-12 py-6">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            {/* COPYRIGHT */}

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-gray-200">
              <p>
                © {new Date().getFullYear()} SHUBHVIKA TRADING COMPANY PRIVATE
                LIMITED. All Rights Reserved.
              </p>

              <span className="hidden sm:inline text-white/30">|</span>

              <p>CIN U47912DC2026PTC474222</p>

              <span className="hidden sm:inline text-white/30">|</span>

              {/* INDIAN FLAG + MADE IN INDIA */}

              <p className="flex items-center gap-2 whitespace-nowrap">
                <img
                  src="https://flagcdn.com/w40/in.png"
                  alt="Indian Flag"
                  width="24"
                  height="16"
                  loading="lazy"
                  className="w-6 h-4 object-cover rounded-[2px] shadow-sm"
                />

                <span>Made in India</span>
              </p>
            </div>

            {/* BOTTOM LINKS */}

            <div className="flex items-center gap-6 text-sm text-gray-200">
              <Link to="/privacy" className="hover:text-[#A9ED78] transition">
                Privacy
              </Link>

              <Link to="/terms" className="hover:text-[#A9ED78] transition">
                Terms
              </Link>

              <Link to="/contact" className="hover:text-[#A9ED78] transition">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ================= FOOTER HEADING =================

function FooterHeading({ title }) {
  return (
    <div className="mb-6">
      <h3 className="text-base font-extrabold text-white">{title}</h3>

      <div className="w-11 h-[3px] bg-[#A9ED78] rounded-full mt-3" />
    </div>
  );
}

// ================= FOOTER COLUMN =================

function FooterColumn({ title, links }) {
  return (
    <div>
      <FooterHeading title={title} />

      <ul className="space-y-3">
        {links.map(([label, path]) => (
          <li key={label}>
            <Link
              to={path}
              className="text-sm text-gray-100 hover:text-[#A9ED78] transition leading-6"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ================= OFFICE CARD =================

function OfficeCard({ title, icon, children }) {
  return (
    <div className="bg-white/[0.07] hover:bg-white/[0.11] border border-white/10 rounded-xl p-5 transition min-h-[145px]">
      <h4 className="text-[#A9ED78] font-extrabold uppercase tracking-[1px] text-sm flex items-center gap-2 mb-3">
        {icon}

        {title}
      </h4>

      <div className="text-sm text-gray-100 leading-[22px]">{children}</div>
    </div>
  );
}

// ================= SERVICE ITEM =================

function ServiceItem({ icon, title, subtitle }) {
  return (
    <div className="flex items-center justify-center lg:justify-start gap-3 px-2 sm:px-5 lg:px-7 border-r border-[#D5E5D0] last:border-r-0">
      <div className="text-[#087C3C] shrink-0">{icon}</div>

      <div>
        <h4 className="font-extrabold text-sm sm:text-base">{title}</h4>

        <p className="text-xs sm:text-sm text-gray-600 mt-1">{subtitle}</p>
      </div>
    </div>
  );
}

// ================= SOCIAL LINK =================

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-10 h-10 rounded-full border border-white/50 flex items-center justify-center text-white hover:bg-[#A9ED78] hover:text-[#063D26] hover:border-[#A9ED78] transition font-bold text-lg"
    >
      {children}
    </a>
  );
}
