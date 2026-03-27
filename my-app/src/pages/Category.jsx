import { useParams } from "react-router-dom";
import { useContext, useEffect } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";

function Category() {
  const { name } = useParams();
  const { products, setCategory } = useContext(ProductContext);

  const categoryMap = {
    men: "men's clothing",
    women: "women's clothing",
    jewelry: "jewelery",
    electronics: "electronics",
  };

  useEffect(() => {
setCategory(categoryMap[name] || "all");
  }, [name]);

  return (
    <div className="px-10 py-8">

      <h2 className="text-2xl font-bold mb-6 capitalize">
        {name} Products
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>

    </div>
  );
}

export default Category;