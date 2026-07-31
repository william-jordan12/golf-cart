export default function ContactPage() {
  return (
    <div className="pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold text-slate-800">Contact Us</h1>
          <p className="text-slate-500 mt-2">Get in touch with our B2B sales team for wholesale inquiries, OEM/ODM projects, and partnerships</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h2 className="text-lg font-semibold text-slate-800 mb-4">Send Us a Message</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Your Name *" required className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                  <input type="text" placeholder="Company Name *" required className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="email" placeholder="Email Address *" required className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                  <input type="text" placeholder="Country *" required className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                </div>
                <input type="text" placeholder="Phone Number" className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                <select className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-white">
                  <option value="">Select Inquiry Type</option>
                  <option>Wholesale / Bulk Order</option>
                  <option>OEM / ODM Project</option>
                  <option>Distribution Partnership</option>
                  <option>After-Sales Support</option>
                  <option>General Inquiry</option>
                </select>
                <textarea placeholder="Tell us about your requirements..." rows={5} className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 resize-none" />
                <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium py-2.5 px-6 rounded-lg transition-colors">Submit Inquiry</button>
              </form>
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-sm font-semibold text-slate-800 mb-3">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-emerald-50 rounded-lg flex items-center justify-center shrink-0"><svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg></div>
                  <div><p className="text-xs text-slate-500">Address</p><p className="text-sm text-slate-800">No. 1888, Suzhou Industrial Park, Jiangsu, China</p></div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-emerald-50 rounded-lg flex items-center justify-center shrink-0"><svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg></div>
                  <div><p className="text-xs text-slate-500">Email</p><p className="text-sm text-slate-800">sales@eagle-ev.com</p></div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-emerald-50 rounded-lg flex items-center justify-center shrink-0"><svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg></div>
                  <div><p className="text-xs text-slate-500">Phone / WhatsApp</p><p className="text-sm text-slate-800">+86 123 456 7890</p></div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-sm font-semibold text-slate-800 mb-3">Business Hours</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-slate-500">Monday - Friday</span><span className="text-slate-800">8:00 - 17:30</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Saturday</span><span className="text-slate-800">8:00 - 12:00</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Sunday</span><span className="text-slate-800">Closed</span></div>
                <p className="text-xs text-slate-400 mt-2">* All times in CST (UTC+8)</p>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-sm font-semibold text-slate-800 mb-3">Quick Response</h3>
              <p className="text-sm text-slate-600">Our team typically responds within 4 hours during business days. Urgent inquiries via WhatsApp receive priority handling.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
