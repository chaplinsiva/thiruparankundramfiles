import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Thiruparankundram Files — A Documentary on Hindu–Muslim Unity",
    description:
        "A powerful documentary exploring Hindu–Muslim unity in Tamil Nadu and the truth behind attempts to divide communities. Support the film and help share the story across India.",
    keywords: [
        "Thiruparankundram",
        "documentary",
        "Hindu Muslim unity",
        "Tamil Nadu",
        "communal harmony",
        "crowdfunding",
        "Indian documentary",
    ],
    authors: [{ name: "Thiruparankundram Files" }],
    openGraph: {
        title: "Thiruparankundram Files — A Documentary on Hindu–Muslim Unity",
        description:
            "Support a groundbreaking documentary exploring centuries of communal harmony in Tamil Nadu. Help us take this story across India.",
        type: "website",
        locale: "en_IN",
        siteName: "Thiruparankundram Files",
        images: [
            {
                url: "https://img.youtube.com/vi/21tZWM5l7xY/maxresdefault.jpg",
                width: 1280,
                height: 720,
                alt: "Thiruparankundram Files Documentary",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Thiruparankundram Files — A Documentary on Hindu–Muslim Unity",
        description:
            "Support a groundbreaking documentary about communal harmony in Tamil Nadu.",
        images: ["https://img.youtube.com/vi/21tZWM5l7xY/maxresdefault.jpg"],
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
            <body className={`${inter.className} antialiased`}>{children}</body>
        </html>
    );
}
