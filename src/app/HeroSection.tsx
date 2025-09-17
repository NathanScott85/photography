import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative flex flex-col md:flex-row items-center justify-between min-h-[60vh] px-4 md:px-16 py-16 bg-gradient-to-br from-white via-indigo-50 to-white overflow-hidden">
      {/* Hero Text */}
      <div className="z-10 md:w-1/2 flex flex-col gap-6 md:gap-8 md:mr-8">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
          Jane Doe <span className="text-indigo-500">Photography</span>
        </h1>
        <p className="text-lg md:text-2xl text-gray-600 max-w-md">
          Capturing moments, telling stories. Explore a world through my lens.
        </p>
        <div className="flex gap-4 mt-2">
          <button className="px-6 py-2 bg-indigo-500 text-white rounded-full font-semibold shadow hover:bg-indigo-600 transition">View Portfolio</button>
          <button className="px-6 py-2 bg-white text-indigo-500 rounded-full font-semibold shadow border border-indigo-500 transition hover:bg-indigo-500 hover:text-white">Contact</button>
        </div>
      </div>
      {/* Hero Image (overlapping card) */}
      <div className="relative mt-20 md:mt-0 md:w-1/2 flex justify-center">
        <div className="absolute -top-4 -left-10 w-64 h-80 bg-indigo-100 rounded-3xl rotate-8 hidden md:flex items-center justify-center">
          <span className="text-indigo-700 text-lg font-bold px-4 text-center select-none">Capturing Life’s Best Moments</span>
        </div>
        <div className="relative z-10 shadow-2xl rounded-3xl overflow-hidden w-64 h-80">
          <Image src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80" alt="Woman standing" fill className="object-cover" />
        </div>
      </div>
    </section>
  );
}
