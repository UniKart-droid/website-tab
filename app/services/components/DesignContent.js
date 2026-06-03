
import Link from "next/link";

export default function DesignContent() {
  return (
    <div className="bg-gray-50 text-gray-800 rounded-2xl overflow-hidden shadow-inner border border-gray-200/50 animate-fadeIn">
      {/* Hero Section */}
      <section className="bg-black text-white py-16 text-center px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          UI/UX Web & App Design
        </h1>
        <p className="text-base text-gray-300 max-w-2xl mx-auto">
          Stunning, modern, and minimalist interfaces that make your brand unique and user-friendly.
        </p>
      </section>

      {/* Services/Features Section */}
      <section className="py-12 px-6 md:px-12 bg-white">
        <h2 className="text-2xl font-bold text-center mb-10">Our Design Expertise</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-50 border border-gray-100 shadow-sm rounded-xl p-6 hover:scale-105 transition duration-300">
            <h3 className="text-lg font-semibold mb-2 text-gray-900">Wireframing & Prototyping</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Before starting the development phase, we create interactive prototypes in Figma so you can experience the live user flow firsthand.
            </p>
          </div>

          <div className="bg-gray-50 border border-gray-100 shadow-sm rounded-xl p-6 hover:scale-105 transition duration-300">
            <h3 className="text-lg font-semibold mb-2 text-gray-900">Minimalist & Modern UI</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              We specialize in clean typography, flawless color coordination, and clutter-free design aesthetics.
            </p>
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="bg-gray-100 py-10 text-center px-4">
        <h3 className="font-bold text-xl mb-4 text-gray-900">Tools We Master</h3>
        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-gray-700">
          <span className="bg-white px-4 py-2 rounded-full border shadow-sm">Figma</span>
          <span className="bg-white px-4 py-2 rounded-full border shadow-sm">Adobe XD</span>
          <span className="bg-white px-4 py-2 rounded-full border shadow-sm">Illustrator</span>
          <span className="bg-white px-4 py-2 rounded-full border shadow-sm">Prototyping</span>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black text-white py-12 text-center">
        <h2 className="text-2xl font-bold mb-3">Want a Stunning Design?</h2>
        <p className="text-gray-400 text-sm mb-6">Let's transform your ideas into a beautiful digital product.</p>
        <Link href="/contact">
          <button className="bg-orange-500 hover:bg-orange-600 px-6 py-2.5 rounded-lg font-semibold text-sm transition">
            Start Project
          </button>
        </Link>
      </section>
    </div>
  );
}