"use client";

import { useState } from "react";
import WebDevContent from "./components/WebDevContent"; 
import AppDevContent from "./components/AppDevContent";
import DesignContent from "./components/DesignContent";
import SeoContent from "./components/SeoContent";

export default function Service() {

  const [activeService, setActiveService] = useState(0);

  const services = [
    { id: "web-dev", label: "Web Development" },
    { id: "app-dev", label: "App Development" },
    { id: "design", label: "Web/App Design" },
    { id: "seo", label: "SEO" },
  ];

  const serviceDetailedContent = {
    "web-dev": <WebDevContent />,
    "app-dev": <AppDevContent />,
    "design": <DesignContent />,
    "seo": <SeoContent />
  };

  return (
    <div className="min-h-screen bg-white text-black p-5">
      <div className="text-4xl font-extrabold text-center my-6">Our Services</div>
      <p className="text-center text-gray-500 mb-4">Click on any button below to update the content area instantly.</p>

      {/* NAVIGATION TABS */}
      <div className="flex flex-wrap gap-4 justify-center my-6 bg-gray-100 p-3 rounded-2xl border max-w-4xl mx-auto sticky top-4 z-10 shadow-sm">
        {services.map((service, index) => (
          <button
            key={service.id}

            onClick={() => setActiveService(index)}
            className={`border px-5 py-2.5 rounded-xl transition duration-300 font-semibold text-sm ${
              activeService === index
                ? "bg-black text-white scale-105 shadow-md"
                : "hover:scale-105 bg-white text-gray-700 border-gray-200"
            }`}
          >
            {service.label}
          </button>
        ))}
      </div>

      <hr className="my-8 border-gray-200 max-w-5xl mx-auto" />

      {/* DYNAMIC CONTENT AREA */}
      <div className="max-w-5xl mx-auto transition-all duration-300">
        {serviceDetailedContent[services[activeService].id]}
      </div>
    </div>
  );
}