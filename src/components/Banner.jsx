
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
    {
        id: 1,
        image: '/poster_1_monsoon_fungal_protection.png',
        alt: 'Monsoon Season Specials - Shubhvika',
        link: '/products?sale=true',
    },
    {
        id: 2,
        image: '/poster_2_healthy_crops.png',
        alt: 'Healthy Crops Better Growth',
        link: '/products',
    },
    {
        id: 3,
        image: '/poster_3_trusted_crop_protection.png',
        alt: 'Nurture Every Harvest',
        link: '/products',
    },
    {
        id: 4,
        image: '/poster_4_monsoon_season_specials.png',
        alt: 'Monsoon Season Specials',
        link: '/products?sale=true',
    },
];

export default function Banner() {
    const [active, setActive] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActive((current) => (current + 1) % slides.length);
        }, 5000);

        return () => clearInterval(timer);
    }, []);

    const previous = () => {
        setActive((current) =>
            (current - 1 + slides.length) % slides.length
        );
    };

    const next = () => {
        setActive((current) =>
            (current + 1) % slides.length
        );
    };

    const slide = slides[active];

    return (
        <section className="w-full bg-[#c7e9b8] overflow-hidden">

            <div className="relative w-full max-w-[1600px] mx-auto">

                {/* Complete Banner Image */}
                <a
                    href={slide.link}
                    key={slide.id}
                    className="block w-full"
                >
                    <img
                        src={slide.image}
                        alt={slide.alt}
                        className="block w-full h-auto object-contain"
                    />
                </a>

                {/* Previous Arrow */}
                <button
                    onClick={previous}
                    aria-label="Previous banner"
                    className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-11 md:h-11 rounded-full bg-white hover:bg-green-50 text-[#075b35] shadow-md flex items-center justify-center"
                >
                    <ChevronLeft size={23} />
                </button>

                {/* Next Arrow */}
                <button
                    onClick={next}
                    aria-label="Next banner"
                    className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-11 md:h-11 rounded-full bg-white hover:bg-green-50 text-[#075b35] shadow-md flex items-center justify-center"
                >
                    <ChevronRight size={23} />
                </button>

                {/* Slider Dots */}
                <div className="absolute bottom-3 md:bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">

                    {slides.map((item, index) => (
                        <button
                            key={item.id}
                            onClick={() => setActive(index)}
                            aria-label={`Go to banner ${index + 1}`}
                            className={`h-2.5 rounded-full transition-all duration-300 ${active === index
                                    ? 'w-7 bg-[#16834b]'
                                    : 'w-2.5 bg-white shadow'
                                }`}
                        />
                    ))}

                </div>

            </div>

        </section>
    );
}
