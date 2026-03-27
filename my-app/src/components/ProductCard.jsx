import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const { addToCart } = useContext(ProductContext);

  return (
    <div className="bg-white p-4 shadow hover:shadow-lg rounded">
      <Link to={`/product/${product.id}`}>
        <img 
          src={product.image} 
          className="h-40 mx-auto object-contain cursor-pointer"
        />
      </Link>

      
      <Link to={`/product/${product.id}`}>
        <h3 className="text-sm mt-2 line-clamp-2 cursor-pointer">
          {product.title}
        </h3>
      </Link>

      <p className="text-lg font-bold mt-2">
        ${product.price}
      </p>

      <button 
        onClick={()=>addToCart(product)}
        className="mt-3 w-full bg-yellow-400 py-2 rounded hover:bg-yellow-500"
      >
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;