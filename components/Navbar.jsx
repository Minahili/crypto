"use client";
import { useState } from "react";
import { HiMenu } from "react-icons/hi";
import Image from "next/image";
import logo from "@/assets/logo.svg"; 

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full absolute top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex justify-between items-center">

        {/* LOGO */}
        <div className="flex items-center gap-2">
          <Image src={logo} alt="Crypto Logo" width={140} height={40} />
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-10 font-medium text-gray-700">
          <a id="/" className="text-blue-600 font-semibold">Home</a>
          <a href="#features" className="hover:text-blue-600 transition">Features</a>
          <a href="#roadmap"className="hover:text-blue-600 transition">Roadmap</a>
          <a href="#blog" className="hover:text-blue-600 transition">Pages</a>
          <a href="#contact" className="hover:text-blue-600 transition">Support</a>

          <button className="border border-gray-400 px-6 py-2 rounded-full hover:bg-blue-600 hover:text-white transition">
            Sign In
          </button>
        </div>

        <HiMenu
          size={28}
          className="md:hidden cursor-pointer"
          onClick={() => setOpen(!open)}
        />

        {open && (
          <div className="absolute top-20 left-0 w-full bg-white shadow-lg flex flex-col items-center py-6 gap-6 md:hidden">
            <a href="/" >Home</a>
            <a href="#features"  >Features</a>
            <a href="#roadmap">Roadmap</a>
            <a href="#blog">Pages</a>
            <a href="#contact">Support</a>
          </div>
        )}
      </div>
    </nav>
  );
}
