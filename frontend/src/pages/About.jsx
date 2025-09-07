import React from "react";

const About = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-gradient-to-br from-green-300 via-blue-200 to-purple-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 px-4">
      <div className="bg-white/80 dark:bg-gray-800/80 rounded-3xl shadow-2xl p-10 flex flex-col items-center max-w-2xl w-full">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 dark:from-green-300 dark:via-blue-300 dark:to-purple-300 mb-6 text-center drop-shadow-lg">
          About Us
        </h1>
        <p className="text-lg text-gray-700 dark:text-gray-200 text-center mb-4">
          Welcome to our project! This platform is designed to provide a seamless and beautiful user experience for everyone. 
          Our mission is to empower users with intuitive tools and a delightful interface.
        </p>
        <div className="text-md text-gray-600 dark:text-gray-300 text-center mb-4">
          <strong>Features:</strong>
          <ul className="list-disc list-inside mt-2 text-left">
            <li>Modern authentication and secure access</li>
            <li>Responsive and accessible design</li>
            <li>Easy navigation and user-friendly forms</li>
            <li>Dark mode support</li>
          </ul>
        </div>
        <p className="text-md text-gray-600 dark:text-gray-300 text-center">
          Built with <span className="font-semibold text-blue-500">React</span>, <span className="font-semibold text-purple-500">Tailwind CSS</span>, and a passion for great user experience.
        </p>
      </div>
    </div>
  );
};

export default About;
