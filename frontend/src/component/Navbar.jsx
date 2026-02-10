import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Brand Name */}
        <Link to="/" className="text-2xl font-bold text-yellow-400">
          🎭 Campus Connect
        </Link>

        {/* Menu for Large Screens */}
        <ul className="hidden md:flex space-x-6">
          <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>
          <li><Link to="/about" className="hover:text-yellow-400">About Us</Link></li>
          <li><Link to="/contact" className="hover:text-yellow-400">Contact</Link></li>
          <li><Link to="/login" className="hover:text-yellow-400">Login</Link></li>
          <li><Link to="/register" className="hover:text-yellow-400">Register</Link></li>
          <li><Link to="/profile" className="hover:text-yellow-400">Profile</Link></li>
        </ul>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <ul className="md:hidden bg-gray-800 p-4 mt-2 space-y-2 text-center">
          <li><Link to="/" className="block hover:text-yellow-400" onClick={() => setIsOpen(false)}>Home</Link></li>
          <li><Link to="/about" className="block hover:text-yellow-400" onClick={() => setIsOpen(false)}>About Us</Link></li>
          <li><Link to="/contact" className="block hover:text-yellow-400" onClick={() => setIsOpen(false)}>Contact</Link></li>
          <li><Link to="/login" className="block hover:text-yellow-400" onClick={() => setIsOpen(false)}>Login</Link></li>
          <li><Link to="/register" className="block hover:text-yellow-400" onClick={() => setIsOpen(false)}>Register</Link></li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
