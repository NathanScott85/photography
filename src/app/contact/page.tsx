import ContactSection from "../ContactSection";
import Breadcrumb from "../components/breadcrumb";
import NavBar from "../components/navbar";
import Image from "next/image";
import forestSkyView from "../components/img/forest-sky-view.jpg";
import Footer from "../Footer";

export const metadata = {
    title: "Contact | Jane Doe Photography",
    description: "Get in touch with Jane Doe Photography for bookings, inquiries, or collaborations.",
};

export default function ContactPage() {
    return (
        <>
            <main className="bg-white text-gray-900 relative pt-24 pb-20 min-h-screen">
                <NavBar />
                {/* Hero header with subtle photographic background */}
                <section className="relative w-full mb-12">
                    <div className="absolute inset-0 overflow-hidden">
                        <Image
                            src={forestSkyView}
                            alt="Foggy forest sky"
                            fill
                            priority={false}
                            className="object-cover object-center scale-105 brightness-[0.9]"
                            placeholder="blur"
                        />
                        {/* Dual overlays: subtle dark tint + soft light gradient for contrast */}
                        <div className="absolute inset-0 bg-black/30 md:bg-black/25" />
                        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-white/70" />
                    </div>
                    <div className="relative max-w-5xl mx-auto px-6 pt-24 pb-20 min-h-[360px] flex flex-col justify-center">
                        <Breadcrumb invert items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
                        <header className="text-center">
                            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]">Get in Touch</h1>
                            <p className="text-white/90 max-w-2xl mx-auto leading-relaxed">Have a question, want to discuss a project, or ready to book a session? Send a message and I’ll respond within 48 hours.</p>
                        </header>
                    </div>
                </section>
                <ContactSection />

            </main>
            <Footer />
        </>
    );
}
