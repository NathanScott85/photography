export default function ContactSection() {
  return (
    <section className="py-20 bg-white w-full">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center text-gray-900">Contact <span className="text-indigo-500">Us</span></h2>
        <p className="text-center text-gray-500 mb-10">We are here to help you 7 days a week and respond within 48 hours.</p>
        <form className="bg-indigo-50 rounded-xl shadow p-8 md:p-12 flex flex-col gap-6 border border-indigo-100">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 flex flex-col">
              <label htmlFor="name" className="font-semibold mb-1">Name *</label>
              <input id="name" name="name" type="text" required className="border border-gray-300 rounded px-4 py-2" />
            </div>
            <div className="flex-1 flex flex-col">
              <label htmlFor="surname" className="font-semibold mb-1">Surname *</label>
              <input id="surname" name="surname" type="text" required className="border border-gray-300 rounded px-4 py-2" />
            </div>
          </div>
          <div className="flex flex-col">
            <label htmlFor="message" className="font-semibold mb-1">Message *</label>
            <textarea id="message" name="message" required rows={4} className="border border-gray-300 rounded px-4 py-2" />
          </div>
          <div className="flex flex-col">
            <label htmlFor="email" className="font-semibold mb-1">Email *</label>
            <input id="email" name="email" type="email" required className="border border-gray-300 rounded px-4 py-2" />
          </div>
          <button type="submit" className="mt-4 px-8 py-3 bg-indigo-600 text-white font-semibold rounded shadow hover:bg-indigo-700 transition">SUBMIT</button>
        </form>
        <div className="mt-12 text-center text-gray-700">
          <h3 className="text-xl font-semibold mb-2">Inquiries</h3>
          <div>Jane Doe Photography</div>
          <div>Wakefield, West Yorkshire, UK</div>
          <div className="mt-2">0123456789</div>
          <div>info@janedoephotography.co.uk</div>
          <div>www.janedoephotography.co.uk</div>
        </div>
      </div>
    </section>
  );
}
