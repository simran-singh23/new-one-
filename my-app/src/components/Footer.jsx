import { useState } from "react";
import { Link } from "react-router-dom";

function Footer() {
  const [feedback, setFeedback] = useState(""); 

  const handleSubmit = (e) => {
    e.preventDefault(); 
    console.log(feedback); 
    setFeedback(""); 
  };

  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-10 py-12">
        <div>
          <h2 className="text-white text-xl font-bold mb-4">ShopEasy</h2>
          <p className="text-sm">
            Your one-stop destination for fashion, electronics, and more.
          </p>

          <div className="flex gap-4 mt-4 text-xl">
            <span className="cursor-pointer hover:text-white">📘</span>
            <span className="cursor-pointer hover:text-white">📸</span>
            <span className="cursor-pointer hover:text-white">🐦</span>
          </div>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Get to Know Us</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>

            <li><Link to="/careers" className="hover:text-white">Careers</Link></li>
            <li><Link to="/press" className="hover:text-white">Press</Link></li>

            <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Make Money</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/sell" className="hover:text-white">Sell on ShopEasy</Link></li>
            
            <li><Link to="/affiliate" className="hover:text-white">Affiliate Program</Link></li>
            <li><Link to="/advertise" className="hover:text-white">Advertise Products</Link></li>

            <li><Link to="/services" className="hover:text-white">Sell Services</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Help</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/help" className="hover:text-white">Customer Service</Link></li>
            
            <li><Link to="/returns" className="hover:text-white">Returns</Link></li>
            <li><Link to="/tracking" className="hover:text-white">Order Tracking</Link></li>
            <li><Link to="/faq" className="hover:text-white">FAQs</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700"></div>

      <div className="px-10 py-8 text-center">
        <h2 className="text-white text-lg font-semibold mb-3">
          Subscribe to get special offers 💌
        </h2>

       
        <form
          className="flex justify-center gap-2"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            placeholder="Enter your feedback ......."
            className="px-4 py-2 w-64 rounded text-black"
            value={feedback} 
            onChange={(e) => setFeedback(e.target.value)} 
          />
          <button
            type="submit"
            className="bg-yellow-400 px-4 py-2 rounded text-black font-semibold hover:bg-yellow-500"
          >
            Submit
          </button>
        </form>
      </div>

      <div className="border-t border-gray-700"></div>

      <div className="text-center py-4 text-sm">
        © 2026 ShopEasy. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;