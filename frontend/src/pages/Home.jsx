import React, { useEffect } from "react";


const Home = () => {
  


  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 px-4">
      <div className="bg-white/80 dark:bg-gray-800/80 rounded-3xl shadow-2xl p-10 flex flex-col items-center max-w-xl w-full">
        <h1 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-300 dark:via-purple-300 dark:to-pink-300 mb-6 text-center drop-shadow-lg">
          Hello World
        </h1>
        <p className="text-xl text-gray-700 dark:text-gray-200 text-center mb-4">
          Welcome to a beautiful homepage! <br />
          Start your journey with us and explore endless possibilities.
        </p>
        <div className="mt-6 flex space-x-4">
          <button className="px-6 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow-lg hover:from-blue-600 hover:to-purple-600 transition">
            Get Started
          </button>
          <button className="px-6 py-2 rounded-full bg-white dark:bg-gray-700 border border-blue-400 text-blue-600 dark:text-blue-300 font-semibold shadow hover:bg-blue-50 dark:hover:bg-gray-600 transition">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
