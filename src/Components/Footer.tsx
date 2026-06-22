import { Link } from "react-router-dom";
import {  Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#121212] text-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-4 gap-10">

        {/* COMPANY */}
        <div>
          <h2 className="text-2xl font-bold text-green-500">
            LEINAD ENTERPRISES
          </h2>

          <p className="mt-4 text-gray-400 leading-relaxed">
            Leinad Enterprise is a registered waste management company in Nairobi
            providing reliable garbage collection, cleaning services, and recycling
            solutions with over 10 years of experience.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-xl font-bold mb-4">QUICK LINKS</h3>

          <ul className="space-y-3 text-gray-400">
            <li>
              <Link to="/" className="hover:text-green-500 transition">
                Home
              </Link>
            </li>

            <li>
              <Link to="/about" className="hover:text-green-500 transition">
                About
              </Link>
            </li>

            <li>
              <Link to="/services" className="hover:text-green-500 transition">
                Services
              </Link>
            </li>

            <li>
              <Link to="/gallery" className="hover:text-green-500 transition">
                Gallery
              </Link>
            </li>

            <li>
              <Link to="/faqs" className="hover:text-green-500 transition">
                FAQs
              </Link>
            </li>

            <li>
              <Link to="/contact" className="hover:text-green-500 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h3 className="text-xl font-bold mb-4">CONNECT</h3>

          <a
            href="https://facebook.com"
            target="_blank"
            className="flex items-center gap-2 bg-green-700 hover:bg-green-800 transition px-4 py-3 rounded-lg w-fit"
          >
            
          </a>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-xl font-bold mb-4">CONTACT</h3>

          <div className="space-y-3 text-gray-400">
            <a
              href="tel:+254789362707"
              className="flex items-center gap-2 hover:text-green-500 transition"
            >
              <Phone size={18} />
              +254 789 362 707
            </a>

            <a
              href="tel:+254737501479"
              className="flex items-center gap-2 hover:text-green-500 transition"
            >
              <Phone size={18} />
              +254 737 501 479
            </a>

            <a
              href="mailto:info@leinadenterprises.com"
              className="flex items-center gap-2 hover:text-green-500 transition"
            >
              <Mail size={18} />
              info@leinadenterprises.com
            </a>

            <p className="flex items-center gap-2">
              <MapPin size={18} />
              Town House, 2nd Floor, Nairobi
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-800 text-center py-5 text-gray-500 text-sm">
        © {new Date().getFullYear()} Leinad Enterprises. All Rights Reserved.
      </div>
    </footer>
  );
}