import Hero from "@/components/Hero";
import VideoSection from "@/components/VideoSection";
import AboutSection from "@/components/AboutSection";
import MissionSection from "@/components/MissionSection";
import DonationSection from "@/components/DonationSection";
import ImpactSection from "@/components/ImpactSection";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main>
            <Hero />
            <VideoSection />
            <AboutSection />
            <MissionSection />
            <DonationSection />
            <ImpactSection />
            <CallToAction />
            <Footer />
        </main>
    );
}
