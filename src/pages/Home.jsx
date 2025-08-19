import React from "react";

function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-3xl text-center bg-white shadow-lg rounded-2xl p-10">
        <h1 className="text-4xl font-extrabold text-blue-700 mb-4">
          Welcome to Our Webpage
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed">
          Discover amazing features, explore our services, and learn more about
          what we offer. Navigate through the pages to get started.
        </p>
        <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition-colors duration-200">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Home;
