import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-10">
      <div className="max-w-7xl mx-auto px-4 flex justify-center items-center gap-4">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} <span className="font-semibold">User Info</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
