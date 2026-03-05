"use client";

import { useRef, useEffect, useState } from "react";

export default function CallToAction() {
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
            { threshold: 0.2 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="relative py-24 md:py-32 px-6 overflow-hidden">
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-r from-dark-950 via-dark-800 to-dark-950" />
                <div className="absolute inset-0 bg-dark-950/80" />
            </div>
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-gold/20 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-gold/20 to-transparent" />

            <div className={`relative z-10 max-w-3xl mx-auto text-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent-gold/30 bg-accent-gold/5 mb-8">
                    <span className="w-2 h-2 rounded-full bg-accent-gold animate-pulse" />
                    <span className="text-accent-gold-light text-sm font-body tracking-wider uppercase">Take Action</span>
                </div>

                <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                    Help Us Share the Truth<br />
                    <span className="text-gradient-gold">& Promote Unity</span>
                </h2>

                <p className="font-body text-lg md:text-xl text-neutral-300 max-w-2xl mx-auto mb-10 leading-relaxed">
                    Your contribution helps this story reach more people across India. Together, we can build bridges of understanding and celebrate the harmony that defines our shared heritage.
                </p>

                <a href="https://rzp.io/rzp/ThiruparankundramFilesDonation" target="_blank" rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 px-12 py-5 bg-gradient-to-r from-accent-gold to-accent-amber text-dark-950 font-body font-bold text-xl rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-accent-gold/30 hover:scale-105 animate-pulse-glow">
                    <svg className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                    </svg>
                    Donate Now
                </a>

                <p className="mt-6 text-sm text-neutral-500 font-body">100% of donations go toward documentary distribution and outreach</p>
            </div>
        </section>
    );
}
