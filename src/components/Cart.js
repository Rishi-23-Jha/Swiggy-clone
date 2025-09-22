import { useSelector, useDispatch } from "react-redux";
import { clearCart, removeItem } from "../utils/cartSlice";

const Cart = () => {
      const dispatch = useDispatch();
  const cartItems = useSelector((store) => store.cart.items);

  const removeCurrentItem = (item) => {
        dispatch(removeItem(item))
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 bg-gray-50 min-h-screen">
      
      <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
         Cart Items ({cartItems.length})
      </h1>
      {cartItems.length === 0 ? (
        <p className="text-gray-600 text-center text-lg">
          Your cart is empty. Add some delicious food 
        </p>
      ) : (
        <div className="space-y-6">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex items-center gap-6 hover:shadow-md transition duration-200"
            >

              
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-gray-900">
                  {item.name}
                </h2>
                <p className="text-gray-600 text-sm mt-1">
                  {item.description || "No description available"}
                </p>
                <p className="text-green-600 font-medium mt-2">
                  ₹{(item.price || item.defaultPrice) / 100}
                </p>
              </div>

             
              <button className="px-4 py-2 bg-red-100 text-red-600 rounded-lg text-sm font-medium hover:bg-red-200 transition" onClick={()=> removeCurrentItem(item)}>
                Remove
              </button>
            </div>
          ))}
            <button
  className="px-4 py-2 bg-red-100 text-red-600 rounded-lg text-sm font-medium hover:bg-red-200 transition"
  onClick={() => dispatch(clearCart())}
>
  Clear Cart
</button>

        </div>
      )}
    </div>
  );
};

export default Cart;
