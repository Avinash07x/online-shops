import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import Logo from "../assets/logo_ecommerce.png";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-black via-gray-900 to-black text-white pt-12 pb-6 px-4">
      
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-10">

        {/* Logo + About */}
        <div className="animate-fadeIn">
          <img
            src={Logo}
            alt="logo"
            className="w-36 mb-4 hover:scale-105 transition-transform duration-300"
          />
          <p className="text-gray-400 leading-6 text-sm">
            Your one-stop destination for trending products. We deliver quality,
            style, and trust right to your doorstep.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-5">
            <span className="p-2 bg-gray-800 rounded-full hover:bg-orange-500 transition duration-300 cursor-pointer">
              <FaFacebookF />
            </span>
            <span className="p-2 bg-gray-800 rounded-full hover:bg-orange-500 transition duration-300 cursor-pointer">
              <FaInstagram />
            </span>
            <span className="p-2 bg-gray-800 rounded-full hover:bg-orange-500 transition duration-300 cursor-pointer">
              <FaTwitter />
            </span>
          </div>
        </div>

        {/* Company Links */}
        <div className="animate-slideUp">
          <h3 className="text-xl font-semibold mb-4 text-orange-500">
            COMPANY
          </h3>
          <ul className="space-y-2 text-gray-400">
            {["Home", "About Us", "Delivery", "Privacy Policy"].map(
              (item, index) => (
                <li
                  key={index}
                  className="hover:text-orange-400 hover:translate-x-1 transition duration-300 cursor-pointer"
                >
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        {/* Contact */}
        <div className="animate-slideUp">
          <h3 className="text-xl font-semibold mb-4 text-orange-500">
            CONTACT
          </h3>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-orange-400 transition duration-300">
              📞 +1404-567889
            </li>
            <li className="hover:text-orange-400 transition duration-300">
              📧 itsavinash0@gmail.com
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-gray-500 text-sm">
        © 2026 YourBrand. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;