import WhyChooseUs from "@/components/WhyChooseUs";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <div className="pt-28 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold text-slate-800">About Eagle EV</h1>
            <p className="text-slate-500 mt-2">China&apos;s trusted electric vehicle manufacturer since 2000</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-10">
            <div>
              <h2 className="text-xl font-semibold text-slate-800 mb-4">Our Story</h2>
              <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
                <p>Founded in the year 2000 in Suzhou Industrial Park, Eagle EV began with a vision to revolutionize short-distance electric transportation. What started as a small workshop has grown into one of China&apos;s premier electric vehicle manufacturers, with a 50,000-square-meter production facility and over 500 skilled employees.</p>
                <p>For over 25 years, we have been committed to research, development, and manufacturing of high-quality electric vehicles. Our product line has expanded from simple golf carts to a comprehensive range including utility trucks, shuttle buses, off-road vehicles, and custom EV solutions for specialized applications.</p>
                <p>Today, Eagle EV exports to over 100 countries across North America, Europe, Southeast Asia, Africa, and Oceania, serving golf courses, resorts, airports, industrial parks, government agencies, and commercial fleets worldwide.</p>
              </div>
            </div>
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <h2 className="text-xl font-semibold text-slate-800 mb-4">Company Profile</h2>
              <div className="space-y-3 text-sm">
                {[{ label: "Founded", value: "2000" }, { label: "Headquarters", value: "Suzhou, Jiangsu, China" }, { label: "Facility Size", value: "50,000 sqm" }, { label: "Employees", value: "500+" }, { label: "Annual Production", value: "10,000+ vehicles" }, { label: "Export Countries", value: "100+" }, { label: "Certifications", value: "ISO9001, CE, EEC" }, { label: "R&D Team", value: "60+ engineers" }].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                    <span className="text-slate-500">{item.label}</span>
                    <span className="font-medium text-slate-800">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-12">
            <h2 className="text-xl font-semibold text-slate-800 mb-4">Quality Control</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[{ title: "Raw Material Inspection", desc: "Every batch of steel, batteries, motors, and components undergoes rigorous incoming quality inspection before production." },
                { title: "Production Line QC", desc: "Each vehicle is inspected at 12 quality control checkpoints throughout the assembly process." },
                { title: "Final Testing", desc: "Every finished vehicle undergoes a 2-hour road test, brake test, range test, and electrical system verification." }].map((item) => (
                <div key={item.title} className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-800 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <WhyChooseUs />
      <section className="py-16 bg-emerald-600">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-white">Partner with Eagle EV</h2>
          <p className="text-emerald-100 mt-2 max-w-xl mx-auto">We welcome distributors, fleet operators, and OEM partners worldwide.</p>
          <Link href="/contact" className="inline-block mt-6 bg-white text-emerald-700 hover:bg-emerald-50 px-6 py-3 rounded-lg font-medium transition-colors">Get in Touch</Link>
        </div>
      </section>
    </>
  );
}
