import { useState, useEffect } from "react";

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false); // State to track scroll position

  // Handle scroll event to apply blur
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true); // If scrolled more than 50px, apply blur
      } else {
        setIsScrolled(false); // Remove blur if less than 50px
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full flex items-center justify-between px-4 py-2 lg:px-8 lg:py-4 z-50 transition-all duration-300 ${
        isScrolled
          ? "backdrop-blur-md bg-transparent"
          : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <div className="flex items-center">
        <img src="/logo.png" alt="logo" className="h-10 lg:h-12" />
      </div>

      {/* Mobile Hamburger Menu */}
      <button
        className="block lg:hidden p-2"
        onClick={toggleMenu}
        aria-label="Toggle Navigation Menu"
      >
        <span className="block w-6 h-0.5 bg-black mb-1"></span>
        <span className="block w-6 h-0.5 bg-black mb-1"></span>
        <span className="block w-6 h-0.5 bg-black"></span>
      </button>

      {/* Navigation Links */}
      <ul
        className={`lg:flex lg:items-center lg:space-x-8 absolute lg:relative top-14 lg:top-0 left-0 lg:left-auto w-full lg:w-auto bg-white lg:bg-transparent transition-all duration-300 ${
          isMobileMenuOpen ? "block" : "hidden lg:block"
        }`}
      >
        <li>
          <a href="/" className="text-black font-semibold hover:text-blue-500">
            Home
          </a>
        </li>
        <li>
          <a
            href="/about"
            className="text-black font-semibold hover:text-blue-500"
          >
            About Us
          </a>
        </li>
        <li>
          <a
            href="/plans"
            className="text-black font-semibold hover:text-blue-500"
          >
            Our Plans
          </a>
        </li>
        <li>
          <a
            href="/contact"
            className="inline-block px-6 py-2 bg-blue-500 text-white font-semibold rounded-md hover:bg-blue-600 transition duration-300"
          >
            Contact Us
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
