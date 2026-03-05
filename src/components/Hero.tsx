"use client";

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Background with gradient overlay */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage:
                            "url('https://img.youtube.com/vi/21tZWM5l7xY/maxresdefault.jpg')",
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-dark-950/80 via-dark-950/70 to-dark-950" />
                <div className="absolute inset-0 bg-gradient-to-r from-dark-950/50 via-transparent to-dark-950/50" />
            </div>

            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-gold/30 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-gold/20 to-transparent" />

            {/* Content */}
            <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent-gold/30 bg-accent-gold/5 mb-8 animate-fade-in">
                    <span className="w-2 h-2 rounded-full bg-accent-gold animate-pulse" />
                    <span className="text-accent-gold-light text-sm font-body tracking-wider uppercase">
                        Documentary Film
                    </span>
                </div>

                {/* Title */}
                <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in-up leading-tight">
                    <span className="text-white">Thiruparankundram</span>
                    <br />
                    <span className="text-gradient-gold">Files</span>
                </h1>

                {/* Decorative line */}
                <div className="flex items-center justify-center gap-4 mb-8 animate-fade-in-up">
                    <div className="h-px w-16 bg-gradient-to-r from-transparent to-accent-gold/50" />
                    <div className="w-2 h-2 rotate-45 border border-accent-gold/50" />
                    <div className="h-px w-16 bg-gradient-to-l from-transparent to-accent-gold/50" />
                </div>

                {/* Subtitle */}
                <p className="font-body text-lg md:text-xl lg:text-2xl text-neutral-300 max-w-3xl mx-auto mb-12 leading-relaxed opacity-0 animate-fade-in-delay">
                    A documentary exploring Hindu–Muslim unity in Tamil Nadu and the truth
                    behind attempts to divide communities.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in-delay">
                    <a
                        href="#video"
                        className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-accent-gold to-accent-amber text-dark-950 font-body font-semibold text-lg rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-accent-gold/25 hover:scale-105"
                    >
                        <svg
                            className="w-5 h-5 transition-transform duration-300 group-hover:scale-110"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                        >
                            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                        </svg>
                        Watch the Documentary
                    </a>
                    <a
                        href="#donate"
                        className="group inline-flex items-center gap-3 px-8 py-4 border-2 border-accent-gold/50 text-accent-gold-light font-body font-semibold text-lg rounded-lg transition-all duration-300 hover:bg-accent-gold/10 hover:border-accent-gold hover:scale-105"
                    >
                        <svg
                            className="w-5 h-5"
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
                        Support the Film
                    </a>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
                <span className="text-xs text-neutral-500 tracking-widest uppercase font-body">
                    Scroll
                </span>
                <svg
                    className="w-5 h-5 text-neutral-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                    />
                </svg>
            </div>
        </section>
    );
}
