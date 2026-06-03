// app/services/components/SeoContent.js
import Link from "next/link";

export default function SeoContent() {
  return (
    <div className="bg-gray-50 text-gray-800 rounded-2xl overflow-hidden shadow-inner border border-gray-200/50 animate-fadeIn">
      {/* Hero Section */}
      <section className="bg-black text-white py-16 text-center px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Search Engine Optimization (SEO)
        </h1>
        <p className="text-base text-gray-300 max-w-2xl mx-auto">
          Aapki website ko Google search par top rank karwane aur organic traffic grow karne ke liye complete SEO strategies.
        </p>
      </section>

      {/* Services Section */}
      <section className="py-12 px-6 md:px-12 bg-white">
        <h2 className="text-2xl font-bold text-center mb-10">Our SEO Strategies</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gray-50 border border-gray-100 shadow-md rounded-xl p-6 hover:scale-105 transition duration-300">
            <h3 className="text-lg font-semibold mb-2 text-gray-900">On-Page SEO</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Meta tags, headings, content optimization, aur internal linking ko perfect karna taaki Google aapke pages ko samajh sake.
            </p>
          </div>

          <div className="bg-gray-50 border border-gray-100 shadow-md rounded-xl p-6 hover:scale-105 transition duration-300">
            <h3 className="text-lg font-semibold mb-2 text-gray-900">Technical SEO</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Website ki speed badhana, sitemaps configuration, robots.txt optimize karna, aur core web vitals ko fix karna.
            </p>
          </div>

          <div className="bg-gray-50 border border-gray-100 shadow-md rounded-xl p-6 hover:scale-105 transition duration-300">
            <h3 className="text-lg font-semibold mb-2 text-gray-900">Keyword Research</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              High-volume aur low-competition keywords ko target karna jo aapke business ke liye real customers lekar aayein.
            </p>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gray-100 py-12 px-6 md:px-12">
        <h2 className="text-2xl font-bold text-center mb-10">Our SEO Process</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <h3 className="font-semibold text-base mb-1 text-gray-900">1. Audit</h3>
            <p className="text-gray-600 text-xs">Website ki current issues check karna.</p>
          </div>
          <div>
            <h3 className="font-semibold text-base mb-1 text-gray-900">2. Research</h3>
            <p className="text-gray-600 text-xs">Competitors aur keywords analyze karna.</p>
          </div>
          <div>
            <h3 className="font-semibold text-base mb-1 text-gray-900">3. Optimize</h3>
            <p className="text-gray-600 text-xs">Content aur code changes live karna.</p>
          </div>
          <div>
            <h3 className="font-semibold text-base mb-1 text-gray-900">4. Tracking</h3>
            <p className="text-gray-600 text-xs">Ranking aur traffic growth monitor karna.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black text-white py-12 text-center">
        <h2 className="text-2xl font-bold mb-3">Rank Higher on Google?</h2>
        <p className="text-gray-400 text-sm mb-6">Let's optimize your website to scale your organic growth.</p>
        <Link href="/contact">
          <button className="bg-orange-500 hover:bg-orange-600 px-6 py-2.5 rounded-lg font-semibold text-sm transition">
            Get Free SEO Audit
          </button>
        </Link>
      </section>
    </div>
  );
}