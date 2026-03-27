import { Link } from "react-router-dom";
import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";

function Navbar() {

  const { setSearch } = useContext(ProductContext);

  return (
    <nav className="bg-white shadow-md px-8 py-4 flex items-center justify-between">

 
      <Link to="/" className="text-2xl font-bold text-gray-800">
        Shopsimu.com
      </Link>


      <div className="hidden md:flex gap-8 text-gray-600 font-medium">
        <Link to="/" className="hover:text-black">Home</Link>
        <Link to="/category/women" className="hover:text-black">Women</Link>
        <Link to="/category/men" className="hover:text-black">Men</Link>
        <Link to="/category/jewelry" className="hover:text-black">Jewelry</Link>
        <Link to="/category/electronics" className="hover:text-black">Electronics</Link>
      </div>


      <div className="flex items-center gap-4">

        <input 
          type="text"
          placeholder="Search products..."
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-1 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />

        <Link 
          to="/cart" 
          className="bg-yellow-400 px-4 py-1 rounded-md hover:bg-yellow-500"
        >
          Cart
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;