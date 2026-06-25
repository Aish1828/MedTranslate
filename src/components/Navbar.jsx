import { FaHeartbeat } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5 bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-2">
        <FaHeartbeat className="text-3xl text-blue-600" />
        <h1 className="text-2xl font-bold text-blue-700">
          MedTranslate
        </h1>
      </div>

      <ul className="hidden md:flex gap-10 font-medium text-gray-600">
        <li className="hover:text-blue-600 cursor-pointer">Home</li>
        <li className="hover:text-blue-600 cursor-pointer">Features</li>
        <li className="hover:text-blue-600 cursor-pointer">How it Works</li>
        <li className="hover:text-blue-600 cursor-pointer">Contact</li>
      </ul>

      <button className="bg-blue-600 px-6 py-3 rounded-full text-white font-semibold hover:bg-blue-700 transition">
        Get Started
      </button>
    </nav>
  );
}

export default Navbar;