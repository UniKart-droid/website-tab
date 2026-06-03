import Link from "next/link";

export default function About() {
  return (
    <div className="bg-gray-50 text-gray-800">

      {/* Hero Section */}
      <section className="bg-black text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          About Us
        </h1>
        <input type='text' placeholder="enter the name"/>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          We are passionate developers dedicated to building modern, scalable, and high-performing web applications.
        </p>
      </section>

      {/* About Content */}
      <section className="py-16 px-6 md:px-20 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Text */}
        <div>
          <h2 className="text-3xl font-bold mb-4">
            Who We Are
          </h2>
          <p className="text-gray-600 mb-4">
            We are a team of skilled developers specializing in frontend and backend technologies. 
            Our mission is to create user-friendly and efficient digital experiences.
          </p>
          <p className="text-gray-600">
            With expertise in React, Next.js, and modern web tools, we deliver solutions that help businesses grow online.
          </p>
        </div>

        {/* Image */}
        <div>
          <img
            src="/favicon.ico"
            alt="About us"
            className="rounded-xl shadow-lg"
          />
        </div>

      </section>

      {/* Skills Section */}
      <section className="bg-gray-100 py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Our Skills
        </h2>

        <div className="grid md:grid-cols-4 gap-8 text-center">

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-lg">Frontend</h3>
            <p className="text-gray-600">React, Next.js, Tailwind CSS</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-lg">Backend</h3>
            <p className="text-gray-600">Node.js, Express, APIs</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-lg">Database</h3>
            <p className="text-gray-600">MongoDB, MySQL</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-lg">Tools</h3>
            <p className="text-gray-600">Git, GitHub, Vercel</p>
          </div>

        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Our Team
        </h2>

        <div className="grid md:grid-cols-3 gap-8 text-center">

          <div className="bg-white p-6 rounded-xl shadow">
            <img
              src="https://img.magnific.com/free-photo/young-handsome-man-wearing-casual-tshirt-blue-background-happy-face-smiling-with-crossed-arms-looking-camera-positive-person_839833-12963.jpg?semt=ais_hybrid&w=740&q=80"
              alt="Team Member"
              className="w-26 h-26 mx-auto rounded-full mb-4"
            />
            <h3 className="font-semibold">John Doe</h3>
            <p className="text-gray-600">Frontend Developer</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <img
              src="https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGVyc29ufGVufDB8fDB8fHww"
              alt="Team Member"
              className="w-26 h-26 mx-auto rounded-full mb-4"
            />
            <h3 className="font-semibold">Jane Smith</h3>
            <p className="text-gray-600">Backend Developer</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <img
              src="https://t4.ftcdn.net/jpg/03/83/25/83/360_F_383258331_D8imaEMl8Q3lf7EKU2Pi78Cn0R7KkW9o.jpg"
              alt="Team Member"
              className="w-26 h-26 mx-auto rounded-full mb-4"
            />
            <h3 className="font-semibold">Alex Lee</h3>
            <p className="text-gray-600">Full Stack Developer</p>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Want to work with us?
        </h2>
        <p className="text-gray-300 mb-6">
          Let’s build something great together.
        </p>

        <Link href="/contact">
          <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-semibold">
            Contact Us
          </button>
        </Link>
      </section>

    </div>
  );
}