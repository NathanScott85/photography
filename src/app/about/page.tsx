import NavBar from "../components/navbar";
import Footer from "../Footer";
import Breadcrumb from "../components/breadcrumb";
import AboutCard from "../AboutCard";
import Image from "next/image";
import Link from "next/link";
import { FiAperture, FiSmile, FiShield, FiClock } from "react-icons/fi";
import forestSkyView from "../components/img/forest-sky-view.jpg";
import portraitSolo from "../components/img/portrait-solo.jpg";
import weddingOne from "../components/img/wedding-one.jpg";
import commercialPhoto from "../components/img/commercial-photography.jpg";

export const metadata = {
  title: "About | Jane Doe Photography",
  description: "Learn more about Jane Doe, her style, and approach to photography.",
};

export default function AboutPage() {
  return (
    <>
  <main className="bg-white text-gray-900 relative pt-24 pb-0 min-h-screen">
        <NavBar />
        <section className="relative w-full mb-12">
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src={forestSkyView}
              alt="Forest sky texture"
              fill
              className="object-cover object-center scale-105 brightness-[0.95]"
              placeholder="blur"
            />
            <div className="absolute inset-0 bg-black/25" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-white/70" />
          </div>
          <div className="relative max-w-5xl mx-auto px-6 pt-24 pb-20 min-h-[320px] flex flex-col justify-center">
            <Breadcrumb invert items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
            <header className="text-center">
              <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]">About</h1>
              <p className="text-white/90 max-w-2xl mx-auto leading-relaxed">A brief look into my journey, philosophy, and the stories I love to capture behind the lens.</p>
            </header>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6">
          <AboutCard />
        </section>

        <section className="max-w-5xl mx-auto px-6 mt-16">
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-gray-900 mb-4">Approach & <span className="text-indigo-500">Philosophy</span></h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                My work focuses on honest moments—quiet gestures, bold laughter, and the spaces in between. I blend documentary
                authenticity with editorial styling to create images that feel timeless yet alive.
              </p>
              <ul className="list-disc pl-5 text-gray-700 space-y-2">
                <li>Story first: every frame contributes to a narrative.</li>
                <li>Guided, never forced: light direction to keep you comfortable.</li>
                <li>Natural light when possible; crafted light when needed.</li>
              </ul>
            </div>
            <div className="bg-surface rounded-2xl border border-[var(--border-subtle)] p-6 md:p-8 ring-1 ring-black/5 shadow-lg md:shadow-xl">
              <blockquote className="text-xl md:text-2xl font-display italic text-gray-900">
                “We don’t take pictures, we make them—together.”
              </blockquote>
              <div className="mt-4 text-sm text-gray-600">— Jane Doe</div>
            </div>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 mt-16">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-gray-900 mb-6">Why Work <span className="text-indigo-500">With Me</span></h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface rounded-2xl border border-[var(--border-subtle)] p-6 ring-1 ring-black/5 shadow-lg md:shadow-xl">
              <FiAperture className="w-8 h-8 text-indigo-600" />
              <h3 className="mt-4 font-display text-xl font-semibold text-gray-900">Editorial craft</h3>
              <p className="mt-2 text-gray-700">Polished, timeless images with just enough direction to make you feel confident—never stiff.</p>
            </div>
            <div className="bg-surface rounded-2xl border border-[var(--border-subtle)] p-6 ring-1 ring-black/5 shadow-lg md:shadow-xl">
              <FiSmile className="w-8 h-8 text-indigo-600" />
              <h3 className="mt-4 font-display text-xl font-semibold text-gray-900">Comfort first</h3>
              <p className="mt-2 text-gray-700">A calm, encouraging presence so you can be yourself—your best photos happen when you’re at ease.</p>
            </div>
            <div className="bg-surface rounded-2xl border border-[var(--border-subtle)] p-6 ring-1 ring-black/5 shadow-lg md:shadow-xl">
              <FiShield className="w-8 h-8 text-indigo-600" />
              <h3 className="mt-4 font-display text-xl font-semibold text-gray-900">Reliable & prepared</h3>
              <p className="mt-2 text-gray-700">Clear timelines, backup gear, and a delivery plan you can count on—no drama, just great work.</p>
            </div>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 mt-16">
          <div className="bg-surface rounded-2xl border border-[var(--border-subtle)] p-8 md:p-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="font-display text-4xl md:text-5xl text-indigo-700">8+</div>
                <div className="text-sm text-gray-600 mt-1">Years shooting</div>
              </div>
              <div className="text-center">
                <div className="font-display text-4xl md:text-5xl text-indigo-700">120+</div>
                <div className="text-sm text-gray-600 mt-1">Weddings captured</div>
              </div>
              <div className="text-center">
                <div className="font-display text-4xl md:text-5xl text-indigo-700">250+</div>
                <div className="text-sm text-gray-600 mt-1">Portrait sessions</div>
              </div>
              <div className="text-center">
                <div className="font-display text-4xl md:text-5xl text-indigo-700">4.9★</div>
                <div className="text-sm text-gray-600 mt-1">Average rating</div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 mt-16">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-gray-900 mb-6">Behind the <span className="text-indigo-500">Lens</span></h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="relative md:col-span-2 h-[280px] md:h-[380px] rounded-2xl overflow-hidden shadow border border-[var(--border-subtle)]">
              <Image src={commercialPhoto} alt="Studio light over set" fill className="object-cover" />
            </div>
            <div className="flex flex-col gap-6">
              <div className="relative h-[132px] md:h-[180px] rounded-2xl overflow-hidden shadow border border-[var(--border-subtle)]">
                <Image src={portraitSolo} alt="Portrait in natural light" fill className="object-cover" />
              </div>
              <div className="relative h-[132px] md:h-[180px] rounded-2xl overflow-hidden shadow border border-[var(--border-subtle)]">
                <Image src={weddingOne} alt="Wedding moments" fill className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 mt-16">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-gray-900 mb-6">The <span className="text-indigo-500">Process</span></h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[{
              n: '01', t: 'Connect', d: 'Share your vision, date, and priorities so we can tailor the experience.'},
              { n: '02', t: 'Plan', d: 'We scout light, build a simple shot plan, and align on expectations.'},
              { n: '03', t: 'Shoot', d: 'Guided but natural—focusing on the real moments you want to remember.'},
              { n: '04', t: 'Deliver', d: 'Thoughtfully edited images delivered on time, in formats you can use.'}
            ].map(s => (
              <div key={s.n} className="bg-surface rounded-2xl border border-[var(--border-subtle)] p-6 ring-1 ring-black/5 shadow-lg md:shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-semibold">{s.n}</div>
                  <h3 className="font-display text-lg font-semibold text-gray-900">{s.t}</h3>
                </div>
                <p className="mt-3 text-gray-700">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 text-sm text-gray-600 flex items-center gap-2">
            <FiClock className="w-4 h-4" /> Typical delivery: 2–4 weeks depending on project.
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 mt-16">
          <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-8 md:p-10 text-center">
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-gray-900 mb-2">Let’s tell your story</h3>
            <p className="text-gray-700 mb-6">Ready to create images that feel like you? I’d love to hear what you’re dreaming up.</p>
            <Link href="/contact" className="inline-block px-8 py-3 bg-indigo-600 text-white font-semibold rounded shadow hover:bg-indigo-700 transition">Get in touch</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
