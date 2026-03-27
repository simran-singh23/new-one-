import { useParams } from "react-router-dom";
import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";

function ProductDetail() {
  const { id } = useParams();
  const { products } = useContext(ProductContext);

  const product = products.find(p => p.id == id);

  return (
    <div className="px-16 py-10 flex gap-10">

    
      <div className="w-1/2">
        <img src={product.image} className="w-full"/>
      </div>


      <div className="w-1/2">
        <h2 className="text-2xl font-bold">{product.title}</h2>

        <p className="mt-4 text-gray-600">
          {product.description}
        </p>

        <p className="mt-4 text-xl font-bold">
          ${product.price}
        </p>

        <button className="mt-6 bg-black text-white px-6 py-2">
          Add to Cart
        </button>
      </div>

    </div>
  );
}

export default ProductDetail;