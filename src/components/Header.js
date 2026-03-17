import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaFacebookF, FaWhatsapp, FaInstagram, FaYoutube } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Courses", path: "/courses" },
    { name: "Admission", path: "/admission" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="w-full">
      
      {/* 🔹 Top Bar */}
      <div className="bg-[#151b4d] py-2 px-4 md:px-6 flex justify-end gap-4 text-white text-sm">
        <FaInstagram className="w-8 h-8 cursor-pointer hover:text-cyan-400" />
        <FaWhatsapp className="w-8 h-8 cursor-pointer hover:text-cyan-400" />
        <FaFacebookF className="w-8 h-8 cursor-pointer hover:text-cyan-400" />
        <FaYoutube className="w-8 h-8 cursor-pointer hover:text-cyan-400" />
      </div>

      {/* 🔹 Main Header */}
      <div className="bg-white px-4 md:px-8 py-3 flex items-center justify-between shadow-md relative">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src="/olypuslogo.png"
            alt="logo"
            className="w-20 md:w-10 lg:w-60 h-24 object-contain"
          />
        </div>

        {/* 🔹 Desktop Nav */}
        <nav className="hidden md:block bg-[#151b4d] px-8 py-3 rounded-bl-full">
          <ul className="flex gap-10 lg:gap-16 text-white font-semibold">
            {navItems.map((item, i) => (
              <li key={i}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    isActive
                      ? "border-b-2 border-white pb-1"
                      : "hover:border-b-2 hover:border-white pb-1 transition"
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* 🔹 Mobile Menu Button */}
        <div className="md:hidden">
          {isOpen ? (
            <HiX
              className="text-3xl text-[#151b4d] cursor-pointer"
              onClick={() => setIsOpen(false)}
            />
          ) : (
            <HiMenu
              className="text-3xl text-[#151b4d] cursor-pointer"
              onClick={() => setIsOpen(true)}
            />
          )}
        </div>

        {/* 🔹 Mobile Nav Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-[#151b4d] text-white flex flex-col items-center py-6 gap-6 md:hidden z-50 shadow-lg">
            {navItems.map((item, i) => (
              <NavLink
                key={i}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "border-b-2 border-white pb-1"
                    : "hover:text-cyan-400 transition"
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
