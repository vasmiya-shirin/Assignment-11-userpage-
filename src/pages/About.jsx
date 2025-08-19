import React from "react";

function About() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-3xl bg-white rounded-2xl shadow-lg p-10">
        <h1 className="text-4xl font-extrabold text-blue-700 mb-6">
          About Us
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed">
          This application demonstrates the power of{" "}
          <span className="font-semibold text-blue-600">React Router</span> for
          smooth navigation,{" "}
          <span className="font-semibold text-blue-600">API fetching</span> for
          dynamic data, and{" "}
          <span className="font-semibold text-blue-600">Tailwind CSS</span> for
          clean and responsive styling.
        </p>
        <p className="mt-4 text-gray-600 text-lg leading-relaxed">
          Our goal is to create a simple yet elegant multi-page application that
          is both visually appealing and easy to use.
        </p>
      </div>
    </div>
  );
}

export default About;
