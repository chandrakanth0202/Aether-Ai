"use client";

export default function Header() {
  return (
    <header className="flex justify-between items-center px-10 py-6 bg-gradient-to-r from-purple-700/30 to-blue-500/20 backdrop-blur-lg sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-white">Aether AI</h1>
      <nav className="flex space-x-6 text-gray-200">
        <a href="#hero" className="hover:text-purple-400">Home</a>
        <a href="#services" className="hover:text-purple-400">Solutions</a>
        <a href="#about" className="hover:text-purple-400">About</a>
        <a href="#contact" className="hover:text-purple-400">Contact</a>
      </nav>
    </header>
  );
}
