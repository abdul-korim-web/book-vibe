import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <img
        src="https://cdn-icons-png.flaticon.com/512/2748/2748558.png"
        alt="404"
        className="w-[180px] md:w-[220px] mb-6 opacity-80"
      />

      <h1 className="text-4xl md:text-5xl font-bold text-[#131313]">
        404
      </h1>

      <h2 className="text-xl md:text-2xl font-semibold mt-2 text-gray-700">
        Page Not Found
      </h2>

      <p className="text-gray-500 mt-3 max-w-[400px]">
        The page you are looking for doesn’t exist or has been moved.
      </p>

      <Link to="/">
        <button className="mt-6 px-6 py-3 rounded-full text-white bg-[#23BE0A] font-semibold text-[16px] hover:bg-[#1fa308] transition">
          Go Back Home
        </button>
      </Link>
    </div>
  );
};

export default NotFound;