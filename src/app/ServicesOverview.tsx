import Image from "next/image";
import weddingOne from "./components/img/wedding-one.jpg";
import portraitSolo from "./components/img/portrait-solo.jpg";
import portraitFamily from "./components/img/portrait-family.jpg";
import commercialPhotography from "./components/img/commercial-photography.jpg";
import engagementCouple from "./components/img/engagement-couple.jpg";

export default function ServicesOverview() {
  return (
    <section className="py-20 bg-indigo-50 w-full">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center text-indigo-700">Photography Services</h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Wedding */}
          <div className="bg-white rounded-xl shadow flex flex-col overflow-hidden border border-indigo-100">
            <div className="w-full h-64 relative">
              <Image src={weddingOne} alt="Wedding" fill className="object-cover" />
            </div>
            <div className="p-8 flex flex-col flex-1">
              <h3 className="text-lg font-semibold mb-2 text-gray-900">Wedding</h3>
              <p className="text-gray-600 mb-6 text-sm">One of my favorite areas of photography that brings together practically all the others at once. In this case, my work is to show strong interpersonal bonds, emotions and the best moments of your big day, and I try not to stick out from the crowd to keep the moments natural.</p>
              <a href="#" className="text-indigo-600 font-semibold text-sm hover:underline mt-auto">LEARN MORE</a>
            </div>
          </div>
          {/* Portraits */}
          <div className="bg-white rounded-xl shadow flex flex-col overflow-hidden border border-indigo-100">
            <div className="w-full h-64 relative">
              <Image src={portraitSolo} alt="Portraits" fill className="object-cover" />
            </div>
            <div className="p-8 flex flex-col flex-1">
              <h3 className="text-lg font-semibold mb-2 text-gray-900">Portraits</h3>
              <p className="text-gray-600 mb-6 text-sm">Portrait photos are perfect for any occasion, from ordinary photos in a frame, through business photos, to fully professional photos taken in the studio. I focus here primarily on the emotions expressed in the eyes of the person being photographed.</p>
              <a href="#" className="text-indigo-600 font-semibold text-sm hover:underline mt-auto">LEARN MORE</a>
            </div>
          </div>
          {/* Engagement & Couple */}
          {/* Family Photography */}
          <div className="bg-white rounded-xl shadow flex flex-col overflow-hidden border border-indigo-100">
            <div className="w-full h-64 relative">
              <Image src={portraitFamily} alt="Family Photography" fill className="object-cover" />
            </div>
            <div className="p-8 flex flex-col flex-1">
              <h3 className="text-lg font-semibold mb-2 text-gray-900">Family Photography</h3>
              <p className="text-gray-600 mb-6 text-sm">Candid and posed family sessions that capture the love, connection, and unique personalities of your family members.</p>
              <a href="#" className="text-indigo-600 font-semibold text-sm hover:underline mt-auto">LEARN MORE</a>
            </div>
          </div>
          {/* Commercial Photography */}
          <div className="bg-white rounded-xl shadow flex flex-col overflow-hidden border border-indigo-100">
            <div className="w-full h-64 relative">
              <Image src={commercialPhotography} alt="Commercial Photography" fill className="object-cover" />
            </div>
            <div className="p-8 flex flex-col flex-1">
              <h3 className="text-lg font-semibold mb-2 text-gray-900">Commercial Photography</h3>
              <p className="text-gray-600 mb-6 text-sm">Professional images for businesses, advertising, and branding—showcasing your products, services, and team in the best light.</p>
              <a href="#" className="text-indigo-600 font-semibold text-sm hover:underline mt-auto">LEARN MORE</a>
            </div>
          </div>
          {/* Product Photography */}
          <div className="bg-white rounded-xl shadow flex flex-col overflow-hidden border border-indigo-100">
            <div className="w-full h-64 relative">
              <Image src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80" alt="Product Photography" fill className="object-cover" />
            </div>
            <div className="p-8 flex flex-col flex-1">
              <h3 className="text-lg font-semibold mb-2 text-gray-900">Product Photography</h3>
              <p className="text-gray-600 mb-6 text-sm">High-quality product images for e-commerce, catalogs, and marketing materials, designed to boost your sales and brand image.</p>
              <a href="#" className="text-indigo-600 font-semibold text-sm hover:underline mt-auto">LEARN MORE</a>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow flex flex-col overflow-hidden border border-indigo-100">
            <div className="w-full h-64 relative">
              <Image src={engagementCouple} alt="Engagement & Couple" fill className="object-cover" />
            </div>
            <div className="p-8 flex flex-col flex-1">
              <h3 className="text-lg font-semibold mb-2 text-gray-900">Engagement & Couple</h3>
              <p className="text-gray-600 mb-6 text-sm">Engagement and couple photography is about capturing the essence, personality, identity and attitude of two people who are spending a lot of time together in love.</p>
              <a href="#" className="text-indigo-600 font-semibold text-sm hover:underline mt-auto">LEARN MORE</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
