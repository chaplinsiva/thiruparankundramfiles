"use client";

import { useRef, useEffect, useState } from "react";

const missions = [
    {
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
            </svg>
        ),
        title: "Promote Communal Harmony",
        description:
            "Foster understanding between communities by showcasing centuries of peaceful coexistence and shared cultural heritage in Tamil Nadu.",
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
            </svg>
        ),
        title: "Share Real Stories",
        description:
            "Amplify the voices of real people from the ground — residents, historians, and community leaders who have witnessed harmony firsthand.",
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
            </svg>
        ),
        title: "Reach All of India",
        description:
            "Take this powerful documentary to audiences across India through screenings, translations, and digital distribution to maximize impact.",
    },
];

export default function MissionSection() {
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
            id="mission"
            ref={sectionRef}
            className="section-padding bg-dark-950 relative"
        >
            <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-950 to-dark-900" />

            <div className="relative z-10 max-w-6xl mx-auto">
                <div
                    className={`text-center mb-16 transition-all duration-700 ${isVisible
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-8"
                        }`}
                >
                    <span className="text-accent-gold text-sm font-body tracking-widest uppercase">
                        Our Purpose
                    </span>
                    <h2 className="font-display text-3xl md:text-5xl font-bold text-white mt-3">
                        The Mission
                    </h2>
                    <div className="mt-4 flex items-center justify-center gap-3">
                        <div className="h-px w-12 bg-accent-gold/40" />
                        <div className="w-1.5 h-1.5 rotate-45 bg-accent-gold/60" />
                        <div className="h-px w-12 bg-accent-gold/40" />
                    </div>
                    <p className="mt-6 font-body text-neutral-400 text-lg max-w-2xl mx-auto">
                        We believe stories have the power to unite people. Here&apos;s what
                        drives us.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {missions.map((mission, index) => (
                        <div
                            key={index}
                            className={`group relative p-8 rounded-2xl border border-dark-400/30 bg-dark-800/30 backdrop-blur-sm transition-all duration-700 delay-${(index + 1) * 200
                                } hover:border-accent-gold/30 hover:bg-dark-700/30 ${isVisible
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-12"
                                }`}
                            style={{
                                transitionDelay: isVisible ? `${(index + 1) * 200}ms` : "0ms",
                            }}
                        >
                            {/* Glow effect on hover */}
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-accent-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10">
                                <div className="w-14 h-14 rounded-xl bg-accent-gold/10 border border-accent-gold/20 flex items-center justify-center text-accent-gold mb-6 group-hover:bg-accent-gold/20 transition-colors duration-300">
                                    {mission.icon}
                                </div>
                                <h3 className="font-display text-xl font-bold text-white mb-3">
                                    {mission.title}
                                </h3>
                                <p className="font-body text-neutral-400 leading-relaxed">
                                    {mission.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
