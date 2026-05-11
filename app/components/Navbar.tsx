import { FaShoppingCart } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 shadow-sm">

      <h1 className="text-3xl font-bold text-green-700">
        Plantify
      </h1>

      <ul className="hidden md:flex gap-8 font-medium">
        <li className="hover:text-green-600 cursor-pointer">
          Home
        </li>

        <li className="hover:text-green-600 cursor-pointer">
          Plants
        </li>

        <li className="hover:text-green-600 cursor-pointer">
          About
        </li>

        <li className="hover:text-green-600 cursor-pointer">
          Contact
        </li>
      </ul>

      <div className="flex items-center gap-4">

        <FaShoppingCart
          className="text-2xl cursor-pointer"
        />

        <button className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition-all">
          Shop Now
        </button>

      </div>

    </nav>
  );
}