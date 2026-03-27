import { createContext, useEffect, useState } from "react";

export const ProductContext = createContext();

const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  const [cart, setCart] = useState([]);

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("all");

  useEffect(() => {

    fetch("https://fakestoreapi.com/products")
 .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        
      })

      .catch((err) => console.log(err));
  }, []);


  const filteredProducts = products.filter((item) => {
    const matchSearch = item.title

      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =

      category === "all" || item.category === category;

    return matchSearch && matchCategory;
  });

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <ProductContext.Provider

      value={{
        products: filteredProducts, 
        cart,
        addToCart,
        removeFromCart,
        search,
        setSearch,
          category,
        setCategory,
      }} >

      {children}
    </ProductContext.Provider>
  );
};

export default ProductProvider;