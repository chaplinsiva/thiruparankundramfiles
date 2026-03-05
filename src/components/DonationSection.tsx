"use client";

import { useRef, useEffect, useState } from "react";

export default function DonationSection() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="donate"
            ref={sectionRef}
            className="section-padding bg-dark-900 relative overflow-hidden"
        >
            {/* Background accents */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-gold/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-amber/5 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-3xl mx-auto">
                <div
                    className={`text-center transition-all duration-700 ${isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                        }`}
                >
                    <span className="text-accent-gold text-sm font-body tracking-widest uppercase">
                        Contribute
                    </span>
                    <h2 className="font-display text-3xl md:text-5xl font-bold text-white mt-3">
                        Support This Documentary
                    </h2>
                    <div className="mt-4 flex items-center justify-center gap-3">
                        <div className="h-px w-12 bg-accent-gold/40" />
                        <div className="w-1.5 h-1.5 rotate-45 bg-accent-gold/60" />
                        <div className="h-px w-12 bg-accent-gold/40" />
                    </div>
                </div>

                <div
                    className={`mt-12 transition-all duration-700 delay-200 ${isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                        }`}
                >
                    {/* Donation card */}
                    <div className="relative p-8 md:p-12 rounded-2xl border border-accent-gold/20 bg-dark-800/50 backdrop-blur-sm">
                        {/* Decorative corner accents */}
                        <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-accent-gold/30 rounded-tl-2xl" />
                        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-accent-gold/30 rounded-br-2xl" />

                        <div className="text-center">
                            <p className="font-body text-neutral-300 text-lg leading-relaxed mb-8">
                                Your generous contribution will directly fund the distribution,
                                multi-language translations, community screenings, and
                                educational outreach of this documentary across India.
                            </p>

                            {/* Donate button */}
                            <a
                                href="https://rzp.io/rzp/ThiruparankundramFilesDonation"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-accent-gold to-accent-amber text-dark-950 font-body font-bold text-xl rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-accent-gold/30 hover:scale-105 animate-pulse-glow"
                            >
                                <svg
                                    className="w-6 h-6 transition-transform duration-300 group-hover:scale-110"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                                    />
                                </svg>
                                Donate Now
                            </a>

                            <p className="mt-6 text-sm text-neutral-500 font-body">
                                Secure payment via Razorpay • Every contribution counts
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
