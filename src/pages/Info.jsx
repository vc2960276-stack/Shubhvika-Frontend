import { Link } from 'react-router-dom';
import {
    ArrowRight, Leaf, Sprout, FlaskConical, Globe, Users,
    Award, TrendingUp, ShieldCheck, Heart, Target,
    MapPin, Calendar, CheckCircle2, Microscope,
    ClipboardCheck, Factory, TestTubes, BadgeCheck,
    Truck, FileCheck, Recycle, Eye
} from 'lucide-react';

/* ═══════════════════════════════════════════
   ABOUT PAGE DATA
   ═══════════════════════════════════════════ */
const aboutStats = [
    { value: '12+', label: 'Years of Excellence', icon: Calendar },
    { value: '150+', label: 'Innovative Products', icon: FlaskConical },
    { value: '50K+', label: 'Farmers Empowered', icon: Users },
    { value: '22', label: 'States Covered', icon: MapPin },
];

const pillars = [
    {
        icon: FlaskConical,
        title: 'Scientific Excellence',
        color: '#075b35',
        bg: '#e8f5e9',
        text: 'Our products are the result of rigorous research, cutting-edge technology, and a team of dedicated experts who share a passion for agricultural progress. By harnessing the power of chemistry, biology, and agronomy, we develop solutions that address the unique challenges faced by farmers in today\'s ever-changing world.',
    },
    {
        icon: Globe,
        title: 'Commitment to Sustainability',
        color: '#1565c0',
        bg: '#e3f2fd',
        text: 'We are acutely aware of our responsibility to the environment and the communities we serve. Every product we create is designed to maximize yields while minimizing environmental impact. From responsible sourcing of raw materials to eco-friendly packaging, sustainability is woven into the fabric of Shubhvika.',
    },
    {
        icon: Users,
        title: 'Empowering Farmers',
        color: '#e65100',
        bg: '#fff3e0',
        text: 'More than a provider of agrochemical solutions, we see ourselves as partners in your success. Through knowledge-sharing, education, and ongoing support, we strive to empower farmers with the insights and resources needed to overcome challenges and achieve remarkable results.',
    },
];

const timeline = [
    {
        year: '2012',
        title: 'The Beginning',
        desc: 'Founded as Solar Crop Science in Gujarat with a vision to deliver quality agrochemical solutions to local farmers.',
    },
    {
        year: '2015',
        title: 'Expanding Horizons',
        desc: 'Grew our product portfolio to 50+ formulations and expanded distribution across 8 states in western and central India.',
    },
    {
        year: '2018',
        title: 'Innovation Drive',
        desc: 'Launched our R&D division focused on sustainable crop nutrition and bio-pesticide development.',
    },
    {
        year: '2021',
        title: 'Rebranding & Growth',
        desc: 'Evolved into Shubhvika Greens Ltd., reaching 15,000+ farmers with 100+ innovative products.',
    },
    {
        year: '2024',
        title: 'National Presence',
        desc: 'Today we serve 50,000+ farmers across 22 states with 150+ products, continuing our legacy of excellence.',
    },
];

const values = [
    { icon: ShieldCheck, title: 'Quality First', desc: 'Every product undergoes stringent quality checks before reaching your farm.' },
    { icon: Heart, title: 'Farmer Centric', desc: 'Your success is our success. We build solutions around real farming challenges.' },
    { icon: Target, title: 'Innovation Led', desc: 'Continuous R&D investment to bring next-generation crop care to market.' },
    { icon: TrendingUp, title: 'Sustainable Growth', desc: 'Balancing productivity with environmental stewardship for future generations.' },
];

/* ═══════════════════════════════════════════
   QUALITY PAGE DATA
   ═══════════════════════════════════════════ */
const qualityStats = [
    { value: '100%', label: 'Lab Tested', icon: Microscope },
    { value: 'ISO', label: 'Certified Processes', icon: ClipboardCheck },
    { value: '0%', label: 'Counterfeit Tolerance', icon: ShieldCheck },
    { value: '24/7', label: 'Quality Monitoring', icon: Eye },
];

const qualitySteps = [
    {
        step: '01',
        icon: FlaskConical,
        title: 'Raw Material Sourcing',
        desc: 'We source only from certified, audited suppliers. Every batch of raw material is tested for purity, potency, and compliance before entering our facility.',
    },
    {
        step: '02',
        icon: Factory,
        title: 'Manufacturing Standards',
        desc: 'Our state-of-the-art manufacturing facility follows strict GMP (Good Manufacturing Practices) and SOPs at every stage of production.',
    },
    {
        step: '03',
        icon: TestTubes,
        title: 'In-Process Testing',
        desc: 'Multiple quality checkpoints during formulation, blending, and packaging ensure consistency and efficacy in every product batch.',
    },
    {
        step: '04',
        icon: Microscope,
        title: 'Final Lab Analysis',
        desc: 'Finished products undergo comprehensive lab testing — including chemical composition, stability, pH, and shelf-life validation.',
    },
    {
        step: '05',
        icon: FileCheck,
        title: 'Regulatory Compliance',
        desc: 'All products meet CIBRC (Central Insecticides Board) guidelines and state-level agricultural regulations before market release.',
    },
    {
        step: '06',
        icon: Truck,
        title: 'Safe Distribution',
        desc: 'Climate-controlled warehousing and tamper-proof packaging ensure products reach farmers in perfect condition.',
    },
];

const certifications = [
    { name: 'ISO 9001:2015', desc: 'Quality Management System' },
    { name: 'ISO 14001', desc: 'Environmental Management' },
    { name: 'GMP Certified', desc: 'Good Manufacturing Practices' },
    { name: 'CIBRC Approved', desc: 'Central Insecticides Board' },
    { name: 'NABL Lab Tested', desc: 'Accredited Laboratory Analysis' },
    { name: 'FSSAI Compliant', desc: 'For Organic Nutrition Range' },
];

/* ═══════════════════════════════════════════
   ABOUT COMPONENT
   ═══════════════════════════════════════════ */
export function About() {
    return (
        <>
            {/* ── HERO ── */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#075b35] via-[#0a7a48] to-[#0d9959]">
                <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5" />
                <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-white/5" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/[.03]" />

                <div className="relative container py-20 md:py-28 text-center text-white">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-4 py-1.5 text-xs font-bold tracking-widest uppercase mb-6">
                        <MapPin size={13} /> Est. 2012 &bull; Gujarat, India
                    </div>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
                        Welcome to<br />
                        <span className="text-[#a9f0c1]">Shubhvika</span>
                    </h1>
                    <p className="mt-5 text-lg md:text-xl text-green-100/90 max-w-2xl mx-auto leading-relaxed">
                        Your Trusted Partner in Agrochemical Excellence!
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                        <Link to="/products" className="inline-flex items-center justify-center gap-2 bg-white text-[#075b35] hover:bg-[#a9f0c1] px-7 py-3 font-extrabold rounded-xl text-sm transition">
                            Explore Our Products <ArrowRight size={17} />
                        </Link>
                        <Link to="/contact" className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 px-7 py-3 rounded-xl text-sm transition">
                            Contact Our Team
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── INTRO ── */}
            <section className="bg-white py-14 md:py-20">
                <div className="container max-w-4xl text-center">
                    <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#299653]">Who We Are</p>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-[#292d2b] mt-2">
                        Your Trusted Partner in Agrochemical Excellence
                    </h2>
                    <p className="mt-6 text-gray-600 text-base md:text-lg leading-relaxed">
                        At <strong className="text-[#075b35]">Shubhvika</strong>, we're not just an
                        agrochemical company; we're your allies in cultivating success. Based in the thriving
                        agricultural heartland of Gujarat, India, we've established ourselves as a beacon of
                        quality, innovation, and sustainability in the industry.
                    </p>
                    <p className="mt-4 text-gray-600 text-base md:text-lg leading-relaxed">
                        Being for over <strong>12 years</strong> in the business, formerly known as{' '}
                        <em className="text-[#075b35] font-semibold">'Solar Crop Science'</em>, our journey
                        began with a simple yet powerful mission: <strong>to empower farmers and nourish the
                            earth</strong>. With a deep understanding of crop needs and a relentless commitment
                        to innovation, we've been transforming the way agriculture thrives.
                    </p>
                </div>
            </section>

            {/* ── STATS ── */}
            <section className="bg-[#075b35] py-12 md:py-16">
                <div className="container grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                    {aboutStats.map(({ icon: Icon, value, label }) => (
                        <div key={label} className="text-center text-white group">
                            <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 grid place-items-center group-hover:bg-white/20 transition">
                                <Icon size={28} />
                            </div>
                            <div className="text-4xl md:text-5xl font-extrabold mt-4">{value}</div>
                            <div className="text-sm text-green-100/80 mt-1 font-medium">{label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── MISSION ── */}
            <section className="bg-[#f6f9f4] py-14 md:py-20">
                <div className="container grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=85"
                            alt="Lush green farmland"
                            className="rounded-3xl shadow-xl w-full h-[400px] md:h-[480px] object-cover"
                        />
                        <div className="absolute -bottom-5 -right-5 hidden md:block bg-white rounded-2xl shadow-xl p-5 w-52">
                            <div className="flex items-center gap-2 text-[#075b35]">
                                <Target size={22} />
                                <span className="font-extrabold text-sm uppercase tracking-wide">Our Mission</span>
                            </div>
                            <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                                Empowering farmers while nurturing the land that sustains us all.
                            </p>
                        </div>
                    </div>
                    <div>
                        <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#299653]">Our Mission</p>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[#292d2b] mt-2">
                            Cultivating Success, Nurturing the Earth
                        </h2>
                        <p className="mt-5 text-gray-600 leading-relaxed text-base">
                            At Shubhvika, our mission is to empower farmers and growers with the
                            tools they need to cultivate healthy, productive crops while nurturing the land
                            that sustains us all.
                        </p>
                        <p className="mt-3 text-gray-600 leading-relaxed text-base">
                            We believe in striking a harmonious balance between technological innovation and
                            sustainable practices, ensuring that future generations inherit a thriving and
                            abundant planet.
                        </p>
                        <div className="mt-7 grid sm:grid-cols-2 gap-3">
                            {[
                                'Research-driven formulations',
                                'Eco-friendly manufacturing',
                                'Farmer education programs',
                                'Pan-India distribution',
                            ].map(item => (
                                <div key={item} className="flex items-center gap-2.5 text-sm text-gray-700">
                                    <CheckCircle2 size={17} className="text-[#20bd68] shrink-0" />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── PILLARS ── */}
            <section className="bg-white py-14 md:py-20">
                <div className="container">
                    <div className="text-center mb-12">
                        <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#299653]">What Drives Us</p>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[#292d2b] mt-2">Our Core Pillars</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                        {pillars.map(p => (
                            <div key={p.title} className="group rounded-3xl border border-slate-100 bg-white p-8 shadow-sm hover:shadow-xl transition-shadow duration-300">
                                <div className="w-14 h-14 rounded-2xl grid place-items-center transition-transform group-hover:scale-110" style={{ backgroundColor: p.bg, color: p.color }}>
                                    <p.icon size={26} />
                                </div>
                                <h3 className="text-xl font-extrabold text-[#292d2b] mt-5">{p.title}</h3>
                                <p className="mt-3 text-sm text-gray-600 leading-relaxed">{p.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── VALUES ── */}
            <section className="bg-gradient-to-r from-[#d9f3ca] via-[#c7e9b8] to-[#a9d991] py-14 md:py-16">
                <div className="container">
                    <div className="text-center mb-10">
                        <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#477c32]">Our Values</p>
                        <h2 className="text-2xl md:text-3xl font-extrabold text-[#17251a] mt-2">Principles That Guide Every Decision</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {values.map(v => (
                            <div key={v.title} className="bg-white/80 backdrop-blur rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition">
                                <div className="w-12 h-12 mx-auto rounded-xl bg-[#075b35] text-white grid place-items-center">
                                    <v.icon size={22} />
                                </div>
                                <h4 className="font-extrabold text-[#292d2b] mt-4">{v.title}</h4>
                                <p className="text-sm text-gray-600 mt-2 leading-relaxed">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── TIMELINE ── */}
            <section className="bg-white py-14 md:py-20">
                <div className="container">
                    <div className="text-center mb-12">
                        <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#299653]">Our Journey</p>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[#292d2b] mt-2">A Legacy of Excellence</h2>
                        <p className="mt-3 text-gray-500 max-w-2xl mx-auto">
                            From our beginnings as Solar Crop Science to becoming Shubhvika Greens
                            Ltd., our journey of over a decade has been defined by unwavering commitment to
                            quality, innovation, and farmer success.
                        </p>
                    </div>
                    <div className="relative max-w-3xl mx-auto">
                        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#c7e9b8] md:-translate-x-px" />
                        {timeline.map((t, i) => (
                            <div key={t.year} className={`relative flex items-start gap-6 mb-10 last:mb-0 md:gap-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:ml-0' : 'md:pl-12 md:ml-auto'}`}>
                                <div className="absolute left-6 md:left-auto md:right-[-9px] top-1 w-4 h-4 rounded-full bg-[#075b35] border-4 border-[#c7e9b8] z-10 -translate-x-1/2 md:translate-x-0" />
                                <div className={`ml-14 md:ml-0 bg-[#f6f9f4] rounded-2xl p-6 border border-green-100 shadow-sm w-full ${i % 2 !== 0 ? 'md:text-left' : 'md:text-right'}`}>
                                    <span className="inline-block text-xs font-extrabold tracking-widest text-[#20bd68] bg-[#e8f5e9] px-3 py-1 rounded-full">{t.year}</span>
                                    <h4 className="font-extrabold text-lg text-[#292d2b] mt-3">{t.title}</h4>
                                    <p className="text-sm text-gray-600 mt-2 leading-relaxed">{t.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── QUOTE BANNER ── */}
            <section className="relative h-[300px] md:h-[400px] overflow-hidden">
                <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85" alt="Golden agricultural fields" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#075b35]/70" />
                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-4">
                    <Sprout size={40} className="text-[#a9f0c1]" />
                    <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold mt-4 max-w-3xl leading-tight">
                        We continue to build on this legacy, driving agricultural progress across India.
                    </h2>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="bg-[#f6f9f4] py-14 md:py-20">
                <div className="container max-w-3xl text-center">
                    <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#299653]">Let's Grow Together</p>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-[#292d2b] mt-3">Ready to grow with us?</h2>
                    <p className="mt-3 text-gray-600 max-w-xl mx-auto">
                        Whether you're a farmer looking for reliable crop solutions or a distributor seeking
                        a trusted partner, we'd love to hear from you.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/products" className="inline-flex items-center justify-center gap-2 bg-[#075b35] text-white hover:bg-black px-8 py-3.5 font-bold rounded-xl text-sm transition">
                            Explore Our Products <ArrowRight size={18} />
                        </Link>
                        <Link to="/contact" className="inline-flex items-center justify-center gap-2 border-2 border-[#075b35] text-[#075b35] hover:bg-[#075b35] hover:text-white px-8 py-3.5 font-bold rounded-xl text-sm transition">
                            Contact Our Team
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}

/* ═══════════════════════════════════════════
   QUALITY COMPONENT
   ═══════════════════════════════════════════ */
export function Quality() {
    return (
        <>
            {/* ── HERO ── */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#0a3d1f] via-[#075b35] to-[#0d9959]">
                <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5" />
                <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-white/5" />

                <div className="relative container py-20 md:py-28 text-center text-white">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-4 py-1.5 text-xs font-bold tracking-widest uppercase mb-6">
                        <ShieldCheck size={13} /> Quality Assurance
                    </div>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
                        Uncompromising<br />
                        <span className="text-[#a9f0c1]">Quality Standards</span>
                    </h1>
                    <p className="mt-5 text-lg md:text-xl text-green-100/90 max-w-2xl mx-auto leading-relaxed">
                        Every product that leaves our facility is a promise of purity, efficacy, and safety
                        to the farmers who trust us.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                        <Link to="/products" className="inline-flex items-center justify-center gap-2 bg-white text-[#075b35] hover:bg-[#a9f0c1] px-7 py-3 font-extrabold rounded-xl text-sm transition">
                            View Products <ArrowRight size={17} />
                        </Link>
                        <Link to="/about" className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 px-7 py-3 rounded-xl text-sm transition">
                            About Our Company
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── STATS ── */}
            <section className="bg-[#075b35] py-12 md:py-16">
                <div className="container grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                    {qualityStats.map(({ icon: Icon, value, label }) => (
                        <div key={label} className="text-center text-white group">
                            <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 grid place-items-center group-hover:bg-white/20 transition">
                                <Icon size={28} />
                            </div>
                            <div className="text-4xl md:text-5xl font-extrabold mt-4">{value}</div>
                            <div className="text-sm text-green-100/80 mt-1 font-medium">{label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── INTRO ── */}
            <section className="bg-white py-14 md:py-20">
                <div className="container max-w-4xl text-center">
                    <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#299653]">Our Promise</p>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-[#292d2b] mt-2">
                        Quality Is Not a Department — It's Our Culture
                    </h2>
                    <p className="mt-6 text-gray-600 text-base md:text-lg leading-relaxed">
                        At <strong className="text-[#075b35]">Shubhvika</strong>, quality assurance
                        begins long before a product reaches the shelf. From the moment raw materials arrive at
                        our facility to the final delivery at a farmer's doorstep, every step is monitored,
                        tested, and documented. We believe that the trust of 50,000+ farmers is earned one
                        batch at a time.
                    </p>
                </div>
            </section>

            {/* ── 6-STEP PROCESS ── */}
            <section className="bg-[#f6f9f4] py-14 md:py-20">
                <div className="container">
                    <div className="text-center mb-12">
                        <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#299653]">How We Ensure Quality</p>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[#292d2b] mt-2">Our 6-Step Quality Process</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {qualitySteps.map(s => (
                            <div key={s.step} className="group relative bg-white rounded-3xl p-7 border border-slate-100 shadow-sm hover:shadow-xl transition-shadow duration-300">
                                <span className="absolute top-5 right-6 text-5xl font-black text-[#e8f5e9] group-hover:text-[#c7e9b8] transition select-none">
                                    {s.step}
                                </span>
                                <div className="w-12 h-12 rounded-xl bg-[#075b35] text-white grid place-items-center relative z-10">
                                    <s.icon size={22} />
                                </div>
                                <h3 className="text-lg font-extrabold text-[#292d2b] mt-4 relative z-10">{s.title}</h3>
                                <p className="text-sm text-gray-600 mt-2 leading-relaxed relative z-10">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CERTIFICATIONS ── */}
            <section className="bg-white py-14 md:py-20">
                <div className="container">
                    <div className="text-center mb-12">
                        <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#299653]">Verified & Certified</p>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[#292d2b] mt-2">Certifications & Compliance</h2>
                        <p className="mt-3 text-gray-500 max-w-xl mx-auto">
                            Our products and processes meet the highest national and international standards.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
                        {certifications.map(c => (
                            <div key={c.name} className="flex items-center gap-4 bg-[#f6f9f4] rounded-2xl p-5 border border-green-100 hover:shadow-md transition">
                                <div className="w-12 h-12 shrink-0 rounded-xl bg-[#075b35] text-white grid place-items-center">
                                    <BadgeCheck size={24} />
                                </div>
                                <div>
                                    <p className="font-extrabold text-[#292d2b]">{c.name}</p>
                                    <p className="text-xs text-gray-500 mt-0.5">{c.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── SUSTAINABILITY ── */}
            <section className="bg-gradient-to-r from-[#d9f3ca] via-[#c7e9b8] to-[#a9d991] py-14 md:py-16">
                <div className="container grid md:grid-cols-2 gap-10 items-center">
                    <div>
                        <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#477c32]">Sustainability</p>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[#17251a] mt-2">
                            Quality That Doesn't Cost the Earth
                        </h2>
                        <p className="mt-4 text-[#17251a]/80 leading-relaxed">
                            Our commitment to quality extends beyond product efficacy. We ensure that every
                            formulation is environmentally responsible — from biodegradable active ingredients
                            to recyclable packaging materials.
                        </p>
                        <ul className="mt-6 space-y-3">
                            {[
                                'Reduced chemical runoff through precision formulations',
                                'Eco-friendly packaging across all product lines',
                                'Responsible sourcing of raw materials',
                                'Continuous reduction of carbon footprint',
                            ].map(item => (
                                <li key={item} className="flex items-start gap-3 text-sm text-[#17251a]/90">
                                    <Recycle className="text-[#075b35] shrink-0 mt-0.5" size={17} />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="rounded-3xl overflow-hidden shadow-xl h-[360px] md:h-[420px]">
                        <img
                            src="https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=800&q=85"
                            alt="Sustainable farming"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="bg-white py-14 md:py-20">
                <div className="container">
                    <div className="rounded-3xl bg-[#075b35] text-white p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <p className="text-xs uppercase tracking-[.2em] font-bold text-[#bde6a8]">Experience the Difference</p>
                            <h2 className="text-2xl md:text-4xl font-extrabold mt-3">See Our Quality in Action</h2>
                            <p className="text-green-100/80 mt-3">
                                Browse our product catalogue or get in touch to learn more about our
                                testing processes and certifications.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-3">
                                <Link to="/products" className="inline-flex items-center gap-2 bg-white text-[#075b35] px-6 py-3 font-bold rounded-xl text-sm hover:bg-[#a9f0c1] transition">
                                    View Products <ArrowRight size={17} />
                                </Link>
                                <Link to="/contact" className="inline-flex items-center gap-2 border-2 border-white/40 text-white px-6 py-3 font-bold rounded-xl text-sm hover:bg-white/10 transition">
                                    Contact Us
                                </Link>
                            </div>
                        </div>
                        <div className="grid gap-4">
                            {[
                                ['Lab Reports', 'Available on request for every product batch'],
                                ['Field Trials', 'Conducted across multiple agro-climatic zones'],
                                ['Farmer Feedback', 'Continuous improvement through real-world results'],
                            ].map(([title, desc]) => (
                                <div key={title} className="flex items-start gap-4 bg-white/10 rounded-2xl p-4">
                                    <div className="w-10 h-10 shrink-0 rounded-xl bg-white/15 grid place-items-center">
                                        <CheckCircle2 size={20} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm">{title}</p>
                                        <p className="text-xs text-green-100/70 mt-0.5">{desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}