import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Menu, X } from "lucide-react";

const Navbar = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
      setIsMenuOpen(!isMenuOpen);
    };
  return (
    <div>
        <nav 
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
        style={{
          background: `rgba(255, 255, 255, 0.1)`,
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(135, 206, 235, 0.2)"
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Left - Logo */}
          <div className="flex items-center">
            <img 
              src="/logo.png" 
              alt="Logo" 
              className="w-24 h-24 rounded-lg shadow-md"
            />
            {/* <span className="ml-3 text-xl font-bold text-sky-800">YourCRM</span> */}
          </div>

          {/* Middle - Menu (Desktop) */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/"
              className="relative px-4 py-2 text-gray-700 font-medium hover:text-sky-700 transition-all duration-300 group"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-sky-400 to-sky-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link 
              to="/customize"
              className="relative px-4 py-2 text-gray-700 font-medium hover:text-sky-700 transition-all duration-300 group"
            >
              Customize
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-sky-400 to-sky-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link 
              to="/about"
              className="relative px-4 py-2 text-gray-700 font-medium hover:text-sky-700 transition-all duration-300 group"
            >
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-sky-400 to-sky-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
          </div>

          {/* Right - Cart & Login */}
          <div className="flex items-center space-x-4">
            {/* Cart Icon */}
            <button 
              className="relative p-2 rounded-xl text-gray-700 hover:text-sky-700 transition-all duration-300 group"
              style={{
                background: `rgba(255, 255, 255, 0.2)`,
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(135, 206, 235, 0.2)"
              }}
            >
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-gray-400 to-gray-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                2
              </span>
            </button>

            {/* Login Button */}
            <button 
              className="hidden md:block px-6 py-2 font-semibold text-white rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              style={{
                background: `linear-gradient(135deg, #363636,#000000)`,
              }}
            >
              Login
            </button>

            {/* Mobile Menu Button */}
            <button 
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-xl text-gray-700 hover:text-sky-700 transition-all duration-300"
              style={{
                background: `rgba(255, 255, 255, 0.2)`,
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(135, 206, 235, 0.2)"
              }}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div 
          className={`md:hidden mt-4 overflow-hidden transition-all duration-300 ${
            isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div 
            className="p-6 rounded-2xl"
            style={{
              background: `rgba(255, 255, 255, 0.15)`,
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(135, 206, 235, 0.2)"
            }}
          >
            <div className="flex flex-col space-y-4">
              <Link 
                to="/"
                className="px-4 py-2 text-gray-700 font-medium hover:text-sky-700 hover:bg-white/20 rounded-lg transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/customize"
                className="px-4 py-2 text-gray-700 font-medium hover:text-sky-700 hover:bg-white/20 rounded-lg transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Customize
              </Link>
              <Link 
                to="/about"
                className="px-4 py-2 text-gray-700 font-medium hover:text-sky-700 hover:bg-white/20 rounded-lg transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <button 
                className="px-6 py-2 font-semibold text-white rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                style={{
                  background: `linear-gradient(135deg, #3b82f6, #0ea5e9)`,
                }}
              >
                Login
              </button>
            </div>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar