import NavBar from "../components/navbar";
import Footer from "../Footer";
import Breadcrumb from "../components/breadcrumb";
import Image from "next/image";
import Link from "next/link";
import forestSkyView from "../components/img/forest-sky-view.jpg";
import portraitFamily from "../components/img/portrait-family.jpg";
import engagementCouple from "../components/img/engagement-couple.jpg";
import { FiCheck } from "react-icons/fi";
import portraitSolo from "../components/img/portrait-solo.jpg";
import weddingOne from "../components/img/wedding-one.jpg";
import commercialPhotography from "../components/img/commercial-photography.jpg";

export const metadata = {
    title: "Services | Jane Doe Photography",
    description: "Explore photography packages, pricing, and FAQs.",
};

export default function ServicesPage() {
    const packages = [
        {
            name: "Portrait",
            price: "$350",
            description: "60-minute session, 1 location, 20 edited images.",
            features: ["Style guide", "Online gallery", "Print rights"],
            img: portraitSolo,
        },
        {
            name: "Wedding",
            price: "from $2,400",
            description: "6+ hours coverage, second shooter optional, timeline support.",
            features: ["Engagement session", "200+ edited images", "Heirloom album options"],
            img: weddingOne,
        },
        {
            name: "Branding",
            price: "$750",
            description: "Half-day content session for teams and founders.",
            features: ["Shot list planning", "Multiple looks", "Usage license"],
            img: commercialPhotography,
        },
    ];

    const faqs = [
        { q: "How soon do we get our photos?", a: "Portraits: 1–2 weeks. Weddings: 3–6 weeks depending on coverage." },
        { q: "Do you travel?", a: "Yes—regional travel included for select packages; destination available on request." },
        { q: "How do we book?", a: "Reach out via the contact form with your date and details; a signed agreement and retainer secures your spot." },
    ];

    return (
        <>
            <main className="bg-white text-gray-900 relative pt-24 pb-0 min-h-screen">
                <NavBar />

                <section className="relative w-full mb-0">
                    <div className="absolute inset-0 overflow-hidden">
                        <Image
                            src={forestSkyView}
                            alt="Subtle forest sky texture"
                            fill
                            className="object-cover object-center scale-105 brightness-[0.95]"
                            placeholder="blur"
                        />
                        <div className="absolute inset-0 bg-black/25" />
                        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-white/70" />
                    </div>
                    <div className="relative max-w-5xl mx-auto px-6 pt-24 pb-20 min-h-[320px] flex flex-col justify-center">
                        <Breadcrumb invert items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />
                        <header className="text-center">
                            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]">Services</h1>
                            <p className="text-white/90 max-w-2xl mx-auto leading-relaxed">Select a package that fits your story, or reach out for a custom quote.</p>
                        </header>
                    </div>
                </section>

                <section className="py-16 bg-indigo-50 w-full">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center text-gray-900">Photography <span className="text-indigo-500">Packages</span></h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                            {packages.map((p) => (
                                <div key={p.name} className="bg-white rounded-xl shadow flex flex-col overflow-hidden border border-indigo-100">
                                    <div className="w-full h-64 relative">
                                        <Image src={p.img} alt={`${p.name} package`} fill className="object-cover" />
                                        {p.name === 'Wedding' && (
                                            <div className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">Most Popular</div>
                                        )}
                                    </div>
                                    <div className="p-8 flex flex-col flex-1">
                                        <div className="flex items-baseline justify-between mb-2">
                                            <h3 className="text-lg font-semibold text-gray-900">{p.name}</h3>
                                            <div className="text-indigo-700 font-display text-lg">{p.price}</div>
                                        </div>
                                        <p className="text-gray-600 mb-4 text-sm">{p.description}</p>
                                        <ul className="text-gray-700 text-sm space-y-1 list-disc pl-5 mb-6">
                                            {p.features.map((f) => (
                                                <li key={f}>{f}</li>
                                            ))}
                                        </ul>
                                        <Link href="/contact" className="text-indigo-600 font-semibold text-sm hover:underline mt-auto">ENQUIRE</Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="max-w-5xl mx-auto px-6 mt-12">
                    <div className="bg-surface rounded-2xl border border-[var(--border-subtle)] p-6 md:p-8 ring-1 ring-black/5 shadow-lg md:shadow-xl">
                        <h2 className="font-display text-2xl md:text-3xl font-semibold text-gray-900">Included with every package</h2>
                        <ul className="mt-4 grid sm:grid-cols-2 gap-3 text-gray-700">
                            {[
                                "Personalized planning call",
                                "Curated online gallery",
                                "High-resolution downloads",
                                "Print rights",
                            ].map((item) => (
                                <li key={item} className="flex items-start gap-3">
                                    <FiCheck className="w-5 h-5 text-indigo-600 mt-0.5" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="max-w-5xl mx-auto px-6 mt-8">
                    <h3 className="font-display text-xl font-semibold text-gray-900 mb-3">Add-ons</h3>
                    <div className="flex flex-wrap gap-2">
                        {["Additional hour", "Second shooter", "Rush edit", "Heirloom album"].map(a => (
                            <span key={a} className="px-3 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full text-sm">{a}</span>
                        ))}
                    </div>
                </section>

                <section className="max-w-5xl mx-auto px-6 mt-16">
                    <h2 className="font-display text-3xl md:text-4xl font-semibold text-gray-900 mb-6 text-center">Recent Work</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[portraitSolo, engagementCouple, portraitFamily].map((img, i) => (
                            <div key={i} className="relative h-[220px] md:h-[260px] rounded-2xl overflow-hidden shadow border border-[var(--border-subtle)]">
                                <Image src={img} alt="Sample work" fill className="object-cover" />
                            </div>
                        ))}
                    </div>
                </section>

                <section className="max-w-5xl mx-auto px-6 mt-16">
                    <div className="bg-surface rounded-2xl border border-[var(--border-subtle)] p-6 md:p-8 ring-1 ring-black/5 shadow-lg md:shadow-xl">
                        <h2 className="font-display text-2xl md:text-3xl font-semibold text-gray-900">FAQs</h2>
                        <div className="mt-6 divide-y divide-[var(--border-subtle)]">
                            {faqs.map((f) => (
                                <details key={f.q} className="py-4 group">
                                    <summary className="flex justify-between items-center cursor-pointer list-none">
                                        <span className="font-medium text-gray-900">{f.q}</span>
                                        <span className="text-indigo-600 group-open:rotate-45 transition">+</span>
                                    </summary>
                                    <p className="mt-2 text-gray-700">{f.a}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="max-w-5xl mx-auto px-6 mt-16">
                    <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-8 md:p-10 text-center">
                        <h3 className="font-display text-2xl md:text-3xl font-semibold text-gray-900 mb-2">Have something specific in mind?</h3>
                        <p className="text-gray-700 mb-6">Let’s tailor a package to your timeline, budget, and creative goals.</p>
                        <Link href="/contact" className="inline-block px-8 py-3 bg-indigo-600 text-white font-semibold rounded shadow hover:bg-indigo-700 transition">Start a conversation</Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
