import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4">
      <img
        src="https://cdni.iconscout.com/illustration/premium/thumb/not-found-illustration-svg-download-png-3861659.png"
        alt="Page Not Found"
        className="w-[350px] transition duration-300 hover:scale-105 hover:brightness-110"
      />

      <h1 className="text-4xl font-semibold text-black mt-4 mb-2 transition duration-300 hover:text-blue-500">
        404 - Page Not Found
      </h1>

      <p className="text-gray-600 mb-6 text-center transition duration-300 hover:text-orange-500">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition duration-300"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
