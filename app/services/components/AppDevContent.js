// app/services/components/AppDevContent.js
import Link from "next/link";

export default function AppDevContent() {
  return (
    <div className="bg-gray-50 text-gray-800 rounded-2xl overflow-hidden shadow-inner border border-gray-200/50 animate-fadeIn">
      {/* Hero Section */}
      <section className="bg-black text-white py-16 text-center px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Mobile App Development Services
        </h1>
        <p className="text-base text-gray-300 max-w-2xl mx-auto">
          We build high-performance and native-quality applications for both Android and iOS platforms.
        </p>
      </section>

      {/* Services Section */}
      <section className="py-12 px-6 md:px-12 bg-white">
        <h2 className="text-2xl font-bold text-center mb-10">Our App Services</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-gray-100 shadow-md rounded-xl p-6 hover:scale-105 transition duration-300">
            <h3 className="text-xl font-semibold mb-3">Cross-Platform Apps</h3>
            <p className="text-gray-600 text-sm">
              Building smooth apps for both Android and iOS from a single codebase using React Native and Flutter.
            </p>
          </div>
          <div className="bg-white border border-gray-100 shadow-md rounded-xl p-6 hover:scale-105 transition duration-300">
            <h3 className="text-xl font-semibold mb-3">UI/UX & Performance</h3>
            <p className="text-gray-600 text-sm">
              Delivering 60fps animations, seamless transitions, and highly user-friendly mobile interfaces.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black text-white py-12 text-center">
        <h2 className="text-2xl font-bold mb-3">Have an App Idea?</h2>
        <Link href="/contact">
          <button className="bg-orange-500 hover:bg-orange-600 px-6 py-2.5 rounded-lg font-semibold text-sm transition">
            Let's Talk
          </button>
        </Link>
      </section>
    </div>
  );
}