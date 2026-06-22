import { useState } from "react";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const location = useLocation();

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Gallary", path: "/gallary" },
    { name: "FAQs", path: "/faqs" },
    { name: "Contact", path: "/contact" },
  ];

  const serviceItems = [
    { name: "Waste Collection", path: "/services#waste" },
    { name: "Recycling", path: "/services#recycling" },
    { name: "Cleaning Services", path: "/services#cleaning" },
    { name: "Hazardous Waste", path: "/services#hazard" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* TOP BAR */}
      <div className="bg-green-900 text-white text-sm py-2 px-6 hidden md:flex justify-between">
        <div className="flex gap-6">
          <span className="flex items-center gap-2">
            <Phone size={15} />
            +254 789 362 707 / +254 737 501 479
          </span>

          <span className="flex items-center gap-2">
            <Mail size={15} />
            info@leinadenterprises.com
          </span>
        </div>

        <div className="flex items-center gap-2">
          <MapPin size={15} />
          Town House 2nd Floor, Nairobi
        </div>
      </div>

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          {/* LOGO */}
          <Link to="/">
            <div className="flex items-center gap-3">

              {/* ICON LOGO */}
              <div className="w-11 h-11 rounded-full bg-linear-to-br from-green-600 to-green-900 flex items-center justify-center shadow-md">
                <span className="text-white text-xl font-bold">♻</span>
              </div>

              {/* TEXT LOGO */}
              <h1 className="text-xl font-bold tracking-wide">
                LEINAD <span className="text-green-700">ENTERPRISES</span>
              </h1>

            </div>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8 font-semibold">

            {menuItems.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                className={`transition ${
                  isActive(item.path)
                    ? "text-green-700 border-b-2 border-green-700"
                    : "hover:text-green-700"
                }`}
              >
                {item.name}
              </Link>
            ))}

            {/* SERVICES DROPDOWN */}
            <div className="relative">
              <button
                onClick={() =>
                  setDesktopServicesOpen(!desktopServicesOpen)
                }
                className="flex items-center gap-1 hover:text-green-700"
              >
                Services <ChevronDown size={16} />
              </button>

              {desktopServicesOpen && (
                <div className="absolute top-8 left-0 bg-white shadow-lg rounded-md w-56 p-3 space-y-2">
                  {serviceItems.map((item, index) => (
                    <Link
                      key={index}
                      to={item.path}
                      onClick={() => setDesktopServicesOpen(false)}
                      className="block text-sm hover:text-green-700"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* CTA BUTTONS */}
            <div className="flex gap-3 ml-6">
              <Link to="/contact">
                <button className="bg-green-700 text-white px-5 py-2 rounded-full font-bold hover:bg-green-800 transition">
                  Contact
                </button>
              </Link>

              <Link to="/about">
                <button className="border border-green-700 text-green-700 px-5 py-2 rounded-full font-bold hover:bg-green-700 hover:text-white transition">
                  More Info
                </button>
              </Link>
            </div>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-3xl"
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`md:hidden bg-white shadow-lg px-6 py-5 space-y-4 transition-all duration-300 ${
            mobileOpen ? "block" : "hidden"
          }`}
        >
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`block font-semibold ${
                isActive(item.path)
                  ? "text-green-700"
                  : "text-gray-700"
              }`}
            >
              {item.name}
            </Link>
          ))}

          {/* MOBILE SERVICES */}
          <div>
            <button
              onClick={() =>
                setMobileServicesOpen(!mobileServicesOpen)
              }
              className="flex items-center gap-1 font-semibold"
            >
              Services <ChevronDown size={16} />
            </button>

            {mobileServicesOpen && (
              <div className="pl-4 mt-2 space-y-2">
                {serviceItems.map((item, index) => (
                  <Link
                    key={index}
                    to={item.path}
                    onClick={() => {
                      setMobileOpen(false);
                      setMobileServicesOpen(false);
                    }}
                    className="block text-gray-600"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}