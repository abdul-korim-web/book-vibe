import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#131313] text-white mt-20">
      <div className="max-w-[1200px] mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        
        <div>
          <h2 className="text-2xl font-bold mb-3">Book Vibe</h2>
          <p className="text-sm text-gray-400">
            Discover and explore your favorite books with a modern and simple experience.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Listed Books</li>
            <li className="hover:text-white cursor-pointer">Pages to Read</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <p className="text-gray-400 text-sm">Name: Abdul Korim</p>
          <p className="text-gray-400 text-sm">Role: MERN Stack Developer</p>
          <p className="text-gray-400 text-sm">Email: abdulkorimwebdeveloper@gmail.com</p>
        </div>
      </div>

      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-400">
        © {new Date().getFullYear()} Abdul Korim. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;