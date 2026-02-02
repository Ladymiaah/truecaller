import React, { useState } from "react";
import { ChevronDown, Menu, PhoneCall, X } from "lucide-react";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // Wrapper ensures it takes full width of the viewport
    <header className="w-full bg-[#fefefe] border-b border-gray-100">
      <nav className="w-full p-6 sm:px-16 sm:py-8 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex gap-8 items-center">
          <div className="flex items-center space-x-2">
            <img src="/logo.png" alt="Logo" className="w-6 h-6" />
            <h2 className="text-xl font-bold text-[#1a1a1a]">Truecaller</h2>
          </div>

          {/* Desktop Links */}
          <ul className="hidden md:flex gap-8 text-[#8a8b88] font-semibold">
            <li className="hover:text-black cursor-pointer transition-colors">
              Services <ChevronDown size={16} className="inline-block ml-1" />
            </li>
            <li className="hover:text-black cursor-pointer transition-colors">
              Solutions <ChevronDown size={16} className="inline-block ml-1" />
            </li>
            <li className="hover:text-black cursor-pointer transition-colors">Resources</li>
            <li className="hover:text-black cursor-pointer transition-colors">Company</li>
          </ul>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex font-bold items-center gap-6">
          <button className="flex items-center gap-2">
            <PhoneCall size={20} />
            <p className="underline">(844)TRUEID</p>
          </button>
          <button>Contact Us</button>
          <button className="bg-[#407e5a] border border-[#87a998] text-white rounded-xl px-5 py-2.5 font-medium hover:bg-black transition-all">
            Book a Demo
          </button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-[#1a1a1a]">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu - Pushes content down */}
      {isOpen && (
        <div className="w-full bg-[#f6f6f6] p-6 flex flex-col gap-6 md:hidden border-t border-gray-200">
          <ul className="flex flex-col gap-4 text-[#8a8b88] font-semibold text-lg">
            <li onClick={() => setIsOpen(false)}>Services</li>
            <li onClick={() => setIsOpen(false)}>Solution</li>
            <li onClick={() => setIsOpen(false)}>Resources</li>
            <li onClick={() => setIsOpen(false)}>Company</li>
          </ul>
          <div className="flex flex-col gap-3 font-bold mt-4">
            <button className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
              <PhoneCall size={20} />
              <p className="underline">(844)TRUEID</p>
            </button>
            <button className="text-left" onClick={() => setIsOpen(false)}>Contact Us</button>
            <button className="bg-[#407e5a] text-white rounded-xl px-5 py-2.5 font-medium" onClick={() => setIsOpen(false)}>
              Book a Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;