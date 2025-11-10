import React from "react";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-dark-900 text-gray-300 py-12 mt-10">
        <hr className="border-gray-700" />
        <br/>
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-72">
          
          {/* Brand / Logo */}
          <div >
            <h2 className="text-2xl font-bold text-white">Nettune</h2>
            <p className="text-gray-400 text-sm mt-1">
              Your gateway to amazing movies & shows.
            </p>
          </div>

          {/* Navigation Links */}
            <div className="flex flex-wrap justify-center gap-6">
            <a href="/" className="hover:text-white transition">Home</a>
            <a href="/movies" className="hover:text-white transition">Movies</a>
            <a href="/" className="hover:text-white transition">About</a>
            <a href="/contact" className="hover:text-white transition">Contact</a>
          </div>
        </div>
        <br />

        <div className="">
          {/* Social Media Icons */}
          <div className="flex gap-4 mb-4 md:mb-0">
            <a href="#" className="hover:text-blue-500 transition">
              <Facebook size={20} />
            </a>
            <a href="#" className="hover:text-sky-400 transition">
              <Twitter size={20} />
            </a>
            <a href="#" className="hover:text-pink-500 transition">
              <Instagram size={20} />
            </a>
            <a href="#" className="hover:text-blue-600 transition">
              <Linkedin size={20} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-gray-500 text-xs text-center md:text-center">
            © {new Date().getFullYear()} Nettune. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs text-center md:text-center">
            By Yara Megawer.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
