"use client";
import React from "react";

const HomePage = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-6">
      {/* Hero Section */}
      <section className="text-center max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Welcome to Our Beautiful City
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Explore the culture, history, and modern lifestyle of our vibrant city.
          From historic landmarks to futuristic skyscrapers, our city has it all.
        </p>
        <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
          Discover More
        </button>
      </section>

      {/* Features Section */}
      <section className="mt-16 grid gap-8 sm:grid-cols-2 md:grid-cols-3 max-w-6xl w-full">
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">History</h3>
          <p className="mt-2 text-gray-600">
            Learn about the rich past, heritage sites, and cultural traditions that shaped our city.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">Modern Life</h3>
          <p className="mt-2 text-gray-600">
            Experience shopping malls, restaurants, nightlife, and everything the modern city offers.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">Nature</h3>
          <p className="mt-2 text-gray-600">
            Parks, gardens, and riversides make the city a perfect balance between nature and life.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm text-center">
        © {new Date().getFullYear()} Our City. All rights reserved.
      </footer>
    </main>
  );
};

export default HomePage;