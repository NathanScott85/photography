type Props = { showHeading?: boolean };

export default function TestimonialsSection({ showHeading = true }: Props) {
  return (
    <section className="py-20 bg-white w-full">
      <div className="max-w-5xl mx-auto px-4">
        {showHeading && (
          <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center text-gray-900">Testimonials</h2>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-indigo-50 rounded-xl shadow p-8 flex flex-col items-center text-center border border-indigo-100">
            <p className="text-lg italic text-gray-700 mb-4">“Jane captured our wedding day perfectly. Every photo is filled with emotion and beauty. We couldn’t be happier!”</p>
            <div className="font-semibold text-indigo-700">Emily &amp; Mark</div>
            <div className="text-gray-500 text-sm">Wedding Clients</div>
          </div>
          <div className="bg-indigo-50 rounded-xl shadow p-8 flex flex-col items-center text-center border border-indigo-100">
            <p className="text-lg italic text-gray-700 mb-4">“The portraits Jane took for my business are stunning and professional. She made me feel comfortable and confident.”</p>
            <div className="font-semibold text-indigo-700">Sarah L.</div>
            <div className="text-gray-500 text-sm">Portrait Client</div>
          </div>
          <div className="bg-indigo-50 rounded-xl shadow p-8 flex flex-col items-center text-center border border-indigo-100">
            <p className="text-lg italic text-gray-700 mb-4">“Our family session was so much fun! Jane was patient with the kids and the photos are beautiful.”</p>
            <div className="font-semibold text-indigo-700">The Robinsons</div>
            <div className="text-gray-500 text-sm">Family Session</div>
          </div>
          <div className="bg-indigo-50 rounded-xl shadow p-8 flex flex-col items-center text-center border border-indigo-100">
            <p className="text-lg italic text-gray-700 mb-4">“Jane’s product photos helped our online shop stand out. Highly recommended for any business!”</p>
            <div className="font-semibold text-indigo-700">Olivia M.</div>
            <div className="text-gray-500 text-sm">Business Owner</div>
          </div>
        </div>
      </div>
    </section>
  );
}
