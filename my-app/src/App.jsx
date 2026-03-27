import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
  import Products from "./pages/Products";
import Cart from "./pages/Cart";
 import ProductDetail from "./pages/ProductDetail";

import Category from "./pages/Category";
import Footer from "./components/Footer";
import About from "./pages/About";
  import Contact from "./pages/Contact";
import Help from "./pages/Help";
function App() {
  return (
    <>
  <Navbar />

  <Routes>
    <Route path="/category/:name" element={<Category />} />
    <Route path="/product/:id" element={<ProductDetail />} />
    <Route path="/" element={<Home />} />
    <Route path="/products" element={<Products />} />
    <Route path="/cart" element={<Cart />} />

    <Route
      path="/women"
      element={
        <h1 className="text-4xl font-bold text-pink-500">
          Women Page 👗
        </h1>
      }
    />


    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/help" element={<Help />} />


    <Route path="/careers" element={<h1 className="p-10">Careers Page</h1>} />

    <Route path="/press" element={<h1 className="p-10">Press Page</h1>} />

    <Route path="/blog" element={<h1 className="p-10">Blog Page</h1>} />

      <Route path="/sell" element={<h1 className="p-10">Sell Page</h1>} />

    <Route path="/affiliate" element={<h1 className="p-10">Affiliate Page</h1>} />

        <Route path="/advertise" element={<h1 className="p-10">Advertise Page</h1>} />

    <Route path="/services" element={<h1 className="p-10">Services Page</h1>} />

    <Route path="/returns" element={<h1 className="p-10">Returns Page</h1>} />
     <Route path="/tracking" element={<h1 className="p-10">Tracking Page</h1>} />

    <Route path="/faq" element={<h1 className="p-10">FAQ Page</h1>} />
  </Routes>

  <Footer />
</>
  );
}

export default App;