"use client";

import { useRef, useEffect, useState } from "react";

export default function AboutSection() {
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

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="about"
            ref={sectionRef}
            className="section-padding bg-dark-900 relative overflow-hidden"
        >
            {/* Background texture */}
            <div className="absolute inset-0 opacity-5">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle at 1px 1px, rgba(201,168,76,0.3) 1px, transparent 0)",
                        backgroundSize: "40px 40px",
                    }}
                />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto">
                <div
                    className={`transition-all duration-700 ${isVisible
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-8"
                        }`}
                >
                    <div className="text-center mb-12">
                        <span className="text-accent-gold text-sm font-body tracking-widest uppercase">
                            The Story
                        </span>
                        <h2 className="font-display text-3xl md:text-5xl font-bold text-white mt-3">
                            About the Documentary
                        </h2>
                        <div className="mt-4 flex items-center justify-center gap-3">
                            <div className="h-px w-12 bg-accent-gold/40" />
                            <div className="w-1.5 h-1.5 rotate-45 bg-accent-gold/60" />
                            <div className="h-px w-12 bg-accent-gold/40" />
                        </div>
                    </div>
                </div>

                <div
                    className={`transition-all duration-700 delay-200 ${isVisible
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-8"
                        }`}
                >
                    {/* Decorative quote mark */}
                    <div className="text-center mb-8">
                        <span className="font-display text-6xl text-accent-gold/20">
                            &ldquo;
                        </span>
                    </div>

                    <div className="space-y-6 text-center">
                        <p className="font-body text-lg md:text-xl text-neutral-300 leading-relaxed">
                            Thiruparankundram, a sacred town in Tamil Nadu, holds a unique
                            place in India&apos;s cultural landscape. For centuries, Hindu and
                            Muslim communities have coexisted here, sharing festivals,
                            traditions, and a deep bond that transcends religious boundaries.
                        </p>
                        <p className="font-body text-lg md:text-xl text-neutral-300 leading-relaxed">
                            This documentary dives deep into this extraordinary relationship,
                            exploring how communities have lived together peacefully despite
                            persistent attempts by external forces to create division and
                            discord.
                        </p>
                        <p className="font-body text-lg md:text-xl text-neutral-400 leading-relaxed">
                            Through interviews with local residents, historians, and
                            community leaders, the film uncovers the truth behind the
                            narratives of division — and reveals a story of resilience,
                            harmony, and shared humanity that the world needs to hear.
                        </p>
                    </div>

                    {/* Bottom decorative element */}
                    <div className="mt-12 flex items-center justify-center gap-4">
                        <div className="h-px w-20 bg-gradient-to-r from-transparent to-accent-gold/30" />
                        <div className="px-4 py-2 rounded-full border border-accent-gold/20 bg-accent-gold/5">
                            <span className="text-accent-gold-light text-sm font-body tracking-wider">
                                Truth • Unity • Harmony
                            </span>
                        </div>
                        <div className="h-px w-20 bg-gradient-to-l from-transparent to-accent-gold/30" />
                    </div>
                </div>
            </div>
        </section>
    );
}
