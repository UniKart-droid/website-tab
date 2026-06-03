import Link from "next/link";

export default function WebDevContent() {
  return (
    <div className="bg-gray-50 text-gray-800 rounded-2xl overflow-hidden shadow-inner border border-gray-200/50 animate-fadeIn">
      {/* Hero Section */}
      <section className="bg-black text-white py-16 text-center px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Web Development Services</h1>
        <p className="text-base text-gray-300 max-w-2xl mx-auto">
          We build fast, scalable and modern websites to grow your business.
        </p>
      </section>

      {/* Services Section */}
      <section className="py-12 px-6 md:px-12 bg-white">
        <h2 className="text-2xl font-bold text-center mb-10">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-100 shadow-md rounded-xl p-6 hover:scale-105 transition duration-300">
            <h3 className="text-xl font-semibold mb-3">Frontend Development</h3>
            <p className="text-gray-600 text-sm">Modern UI using React, Next.js, and Tailwind CSS.</p>
          </div>
          <div className="bg-white border border-gray-100 shadow-md rounded-xl p-6 hover:scale-105 transition duration-300">
            <h3 className="text-xl font-semibold mb-3">Backend Development</h3>
            <p className="text-gray-600 text-sm">Secure and scalable APIs using Node.js and Express.</p>
          </div>
          <div className="bg-white border border-gray-100 shadow-md rounded-xl p-6 hover:scale-105 transition duration-300">
            <h3 className="text-xl font-semibold mb-3">Full Stack Development</h3>
            <p className="text-gray-600 text-sm">Complete web solutions from design to deployment.</p>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gray-100 py-12 px-6 md:px-12">
        <h2 className="text-2xl font-bold text-center mb-10">Our Process</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div><h3 className="font-semibold text-base mb-1">1. Planning</h3><p className="text-gray-600 text-xs">Requirements.</p></div>
          <div><h3 className="font-semibold text-base mb-1">2. Design</h3><p className="text-gray-600 text-xs">UI/UX Wireframes.</p></div>
          <div><h3 className="font-semibold text-base mb-1">3. Development</h3><p className="text-gray-600 text-xs">Coding & Scaling.</p></div>
          <div><h3 className="font-semibold text-base mb-1">4. Launch</h3><p className="text-gray-600 text-xs">Deployment.</p></div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black text-white py-12 text-center">
        <h2 className="text-2xl font-bold mb-3">Ready to build your website?</h2>
        <Link href="/contact">
          <button className="bg-orange-500 hover:bg-orange-600 px-6 py-2.5 rounded-lg font-semibold text-sm transition">
            Contact Us
          </button>
        </Link>
      </section>
    </div>
  );
}