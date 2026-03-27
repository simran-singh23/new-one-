import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";

function Cart() {
  const { cart } = useContext(ProductContext);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">Your Cart</h2>

      {cart.map((item, i) => (
        <div key={i} className="flex justify-between mt-4 border-b pb-2">
          <p>{item.title}</p>
          <p>${item.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Cart;