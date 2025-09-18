import Image from "next/image";

export default function AboutCard() {
  return (
    <section className="relative max-w-4xl mx-auto -mt-24 mr-24 z-20 px-4 mb-12">
      <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 border border-indigo-100">
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-indigo-200 flex-shrink-0">
          <Image src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=256&q=80" alt="Jane Doe" width={128} height={128} className="object-cover" />
        </div>
        <div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-900">
            About <span className="text-indigo-500">Me</span>
          </h2>
          <p className="text-gray-700 leading-relaxed max-w-xl">
            I'm Jane Doe, a passionate photographer specializing in landscapes, portraits, and events. Welcome to my portfolio website where I showcase my favorite work and share my journey through the lens.
          </p>
        </div>
      </div>
    </section>
  );
}
