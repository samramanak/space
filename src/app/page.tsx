"use client";
import React from "react";
import Image from "next/image";

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-900 to-blue-900 text-white overflow-hidden relative">
      {/* Background Stars Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="animate-pulse w-2 h-2 bg-white rounded-full absolute top-10 left-1/4"></div>
        <div className="animate-ping w-1 h-1 bg-blue-300 rounded-full absolute top-1/3 left-2/3"></div>
        <div className="animate-pulse w-1.5 h-1.5 bg-pink-400 rounded-full absolute top-2/3 left-1/5"></div>
        <div className="animate-ping w-1 h-1 bg-yellow-300 rounded-full absolute top-3/4 left-3/4"></div>
      </div>

      {/* Navigation */}
      <header className="flex justify-between items-center p-6 bg-black/40 backdrop-blur-md">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-blue-300 animate-pulse">
          Space Journey
        </h1>
        <nav className="space-x-6">
          <a href="#home" className="hover:text-pink-400">Home</a>
          <a href="#about" className="hover:text-blue-400">About</a>
          <a href="#contact" className="hover:text-purple-400">Contact</a>
        </nav>
      </header>

      {/* Home Section */}
      <section id="home" className="flex flex-col items-center text-center py-20">
        <h2 className="text-4xl font-semibold mb-6 animate-pulse">Welcome to the Space Journey</h2>
        <p className="max-w-2xl text-lg mb-8">
          Explore the mysteries of galaxies, planets, and stars.  
          Experience the universe like never before!
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
          <Image src="/plat.jpg" alt="Planet" width={300} height={200} className="rounded-2xl shadow-lg" />
          <Image src="/as.jpg" alt="Astronaut" width={300} height={200} className="rounded-2xl shadow-lg" />
          <Image src="/ga.jpg" alt="Galaxy" width={300} height={200} className="rounded-2xl shadow-lg" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="text-center py-20 bg-black/30 backdrop-blur-md">
        <h2 className="text-3xl font-semibold mb-4 text-purple-300">About Me</h2>
        <p className="max-w-2xl mx-auto text-lg mb-8">
          Hi, I'm <span className="text-pink-400 font-bold">Samra Manak</span>.  
          I love exploring creative ideas through design and technology.  
          My dream is to inspire others to look beyond — into the infinite beauty of space.
        </p>
        <Image src="/sa.jpg" alt="Samra" width={250} height={250} className="mx-auto rounded-full shadow-xl border-2 border-pink-400" />
      </section>

      {/* Contact Section */}
      <section id="contact" className="text-center py-20">
        <h2 className="text-3xl font-semibold mb-4 text-blue-300">Contact</h2>
        <p className="text-lg mb-2">Name: <span className="text-pink-400">Samra Manak</span></p>
        <p className="text-lg mb-6">Phone: <span className="text-yellow-300"></span></p>
        <p className="text-lg">Let’s connect and create something amazing — even beyond the stars!</p>
      </section>

      {/* Footer */}
      <footer className="text-center py-4 bg-black/50 text-sm text-gray-300">
        © 2025 Space Journey by Samra Manak | All Rights Reserved
      </footer>
    </div>
  );
}
