import Image from "next/image";
import Link from "next/link";
import NavBar from "../components/navbar";
import Breadcrumb from "../components/breadcrumb";
import Footer from "../Footer";
import TestimonialsSection from "../TestimonialsSection";
import woodsWithLake from "../components/img/woods-with-lake.jpg";
import weddingOne from "../components/img/wedding-one.jpg";
import engagementCouple from "../components/img/engagement-couple.jpg";
import portraitFamily from "../components/img/portrait-family.jpg";
import commercialPhotography from "../components/img/commercial-photography.jpg";
import portraitSolo from "../components/img/portrait-solo.jpg";
import { FiHeart, FiUsers, FiClock, FiCamera } from "react-icons/fi";

export const metadata = {
    title: "Testimonials | Jane Doe Photography",
    description: "Hear what clients say about working with Jane Doe Photography.",
};

export default function TestimonialsPage() {
    return (
        <>
            <main className="bg-white text-gray-900 relative pt-24 pb-0 min-h-screen">
                <NavBar />
                <section className="relative w-full mb-0">
                    <div className="absolute inset-0 overflow-hidden">
                        <Image
                            src={woodsWithLake}
                            alt="Forest reflecting on a calm lake"
                            fill
                            priority={false}
                            className="object-cover object-center scale-105 brightness-[0.9]"
                            placeholder="blur"
                        />
                        <div className="absolute inset-0 bg-black/30 md:bg-black/25" />
                        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-white/70" />
                    </div>
                    <div className="relative max-w-5xl mx-auto px-6 pt-24 pb-20 min-h-[360px] flex flex-col justify-center">
                        <Breadcrumb invert items={[{ label: 'Home', href: '/' }, { label: 'Testimonials' }]} />
                        <header className="text-center">
                            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]">Testimonials</h1>
                            <p className="text-white/90 max-w-2xl mx-auto leading-relaxed">Real stories from couples, families, and brands who trusted me to capture their moments.</p>
                        </header>
                    </div>
                </section>
                <section className="py-16 bg-[var(--color-indigo-50)]">
                    <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
                        <div className="relative h-80 md:h-[420px] rounded-xl overflow-hidden shadow border border-indigo-100">
                            <Image src={engagementCouple} alt="Engagement session at golden hour" fill className="object-cover" placeholder="blur" />
                        </div>
                        <div className="bg-white rounded-xl shadow p-8 border border-gray-100">
                            <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-900 mb-4">Featured <span className="text-indigo-500">Story</span></h2>
                            <p className="text-lg italic text-gray-700 mb-4">“From the very first moment, Jane made us feel completely at ease. She captured the quiet, in-between moments we’ll cherish forever.”</p>
                            <div className="font-semibold text-indigo-700">Ava &amp; Mia</div>
                            <div className="text-gray-500 text-sm">Engagement Session</div>
                        </div>
                    </div>
                </section>
                <section className="py-16 bg-white">
                    <div className="max-w-7xl mx-auto px-6">
                        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center text-gray-900">Client <span className="text-indigo-500">Moments</span></h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div className="relative h-40 md:h-52 rounded-lg overflow-hidden shadow border border-indigo-100">
                                <Image src={weddingOne} alt="First dance under twinkle lights" fill className="object-cover" placeholder="blur" />
                            </div>
                            <div className="relative h-40 md:h-52 rounded-lg overflow-hidden shadow border border-indigo-100">
                                <Image src={portraitFamily} alt="Family laughing together in a park" fill className="object-cover" placeholder="blur" />
                            </div>
                            <div className="relative h-40 md:h-52 rounded-lg overflow-hidden shadow border border-indigo-100">
                                <Image src={commercialPhotography} alt="Product shoot on a clean backdrop" fill className="object-cover" placeholder="blur" />
                            </div>
                            <div className="relative h-40 md:h-52 rounded-lg overflow-hidden shadow border border-indigo-100">
                                <Image src={portraitSolo} alt="Editorial portrait in soft window light" fill className="object-cover" placeholder="blur" />
                            </div>
                            <div className="relative h-40 md:h-52 rounded-lg overflow-hidden shadow border border-indigo-100">
                                <Image src={engagementCouple} alt="Couple walking hand-in-hand" fill className="object-cover" placeholder="blur" />
                            </div>
                            <div className="relative h-40 md:h-52 rounded-lg overflow-hidden shadow border border-indigo-100">
                                <Image src={woodsWithLake} alt="Tranquil lakeside reflection" fill className="object-cover" placeholder="blur" />
                            </div>
                        </div>
                    </div>
                </section>
                <TestimonialsSection showHeading={true} />
                {/* What Clients Loved */}
                <section className="py-16 bg-white">
                    <div className="max-w-6xl mx-auto px-6">
                        <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center text-gray-900">What Clients <span className="text-indigo-500">Loved</span></h2>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <div className="bg-white rounded-xl shadow p-6 border border-gray-200 text-center">
                                <div className="mx-auto mb-3 w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center">
                                    <FiHeart className="text-indigo-600 text-2xl" />
                                </div>
                                <h3 className="font-semibold text-gray-900 mb-1">Stress‑free Sessions</h3>
                                <p className="text-gray-600 text-sm">Gentle direction so you can relax and be yourselves.</p>
                            </div>
                            <div className="bg-white rounded-xl shadow p-6 border border-gray-200 text-center">
                                <div className="mx-auto mb-3 w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center">
                                    <FiUsers className="text-indigo-600 text-2xl" />
                                </div>
                                <h3 className="font-semibold text-gray-900 mb-1">Great With Families</h3>
                                <p className="text-gray-600 text-sm">Patient with kids and attentive to your guests.</p>
                            </div>
                            <div className="bg-white rounded-xl shadow p-6 border border-gray-200 text-center">
                                <div className="mx-auto mb-3 w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center">
                                    <FiClock className="text-indigo-600 text-2xl" />
                                </div>
                                <h3 className="font-semibold text-gray-900 mb-1">Quick Turnaround</h3>
                                <p className="text-gray-600 text-sm">Clear timelines and fast delivery of your gallery.</p>
                            </div>
                            <div className="bg-white rounded-xl shadow p-6 border border-gray-200 text-center">
                                <div className="mx-auto mb-3 w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center">
                                    <FiCamera className="text-indigo-600 text-2xl" />
                                </div>
                                <h3 className="font-semibold text-gray-900 mb-1">Timeless Editing</h3>
                                <p className="text-gray-600 text-sm">Natural, true‑to‑life colors that age beautifully.</p>
                            </div>
                        </div>
                    </div>
                </section>
                {/* CTA */}
                <section className="py-16">
                    <div className="max-w-5xl mx-auto px-6">
                        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-10 text-center">
                            <h3 className="font-display text-2xl md:text-3xl font-bold text-gray-900 mb-3">Ready to tell your story?</h3>
                            <p className="text-gray-600 mb-6">Let’s create something beautiful together. I’d love to learn about your plans and help bring your vision to life.</p>
                            <Link href="/contact" className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700">Contact Me</Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
