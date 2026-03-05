"use client";

import { useState, useRef, useEffect } from "react";

export default function VideoSection() {
    const [isLoaded, setIsLoaded] = useState(false);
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
            id="video"
            ref={sectionRef}
            className="section-padding bg-dark-950 relative"
        >
            {/* Background accent */}
            <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950" />

            <div className="relative z-10 max-w-5xl mx-auto">
                {/* Section header */}
                <div
                    className={`text-center mb-12 transition-all duration-700 ${isVisible
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-8"
                        }`}
                >
                    <span className="text-accent-gold text-sm font-body tracking-widest uppercase">
                        Watch
                    </span>
                    <h2 className="font-display text-3xl md:text-5xl font-bold text-white mt-3">
                        The Documentary
                    </h2>
                    <div className="mt-4 flex items-center justify-center gap-3">
                        <div className="h-px w-12 bg-accent-gold/40" />
                        <div className="w-1.5 h-1.5 rotate-45 bg-accent-gold/60" />
                        <div className="h-px w-12 bg-accent-gold/40" />
                    </div>
                </div>

                {/* Video embed */}
                <div
                    className={`transition-all duration-1000 delay-200 ${isVisible
                            ? "opacity-100 translate-y-0 scale-100"
                            : "opacity-0 translate-y-12 scale-95"
                        }`}
                >
                    <div className="relative rounded-2xl overflow-hidden border border-dark-400/50 shadow-2xl shadow-black/50">
                        {/* Decorative glow */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-accent-gold/10 via-accent-amber/5 to-accent-gold/10 rounded-2xl blur-xl opacity-50" />

                        <div className="relative video-container bg-dark-800">
                            {!isLoaded && isVisible && (
                                <button
                                    onClick={() => setIsLoaded(true)}
                                    className="absolute inset-0 z-10 flex items-center justify-center bg-dark-800 group cursor-pointer"
                                    aria-label="Play documentary trailer"
                                >
                                    {/* Thumbnail */}
                                    <img
                                        src="https://img.youtube.com/vi/21tZWM5l7xY/maxresdefault.jpg"
                                        alt="Thiruparankundram Files Documentary Trailer"
                                        className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
                                    />
                                    {/* Play button */}
                                    <div className="relative z-10 w-20 h-20 md:w-24 md:h-24 rounded-full bg-accent-gold/90 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-accent-gold shadow-xl shadow-accent-gold/30">
                                        <svg
                                            className="w-8 h-8 md:w-10 md:h-10 text-dark-950 ml-1"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                                        </svg>
                                    </div>
                                </button>
                            )}

                            {isLoaded && (
                                <iframe
                                    src="https://www.youtube.com/embed/21tZWM5l7xY?autoplay=1&rel=0"
                                    title="Thiruparankundram Files Documentary"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                    loading="lazy"
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
