import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart } = useCart();

  const totalPrice =
    cart.reduce((total, item) => total + item.price * item.qty, 0);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h2 className="text-2xl font-black text-gray-900 mb-6">Your Cart</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500 bg-gray-50 rounded-xl p-8 text-center border border-dashed border-gray-200">
          Your cart is empty.
        </p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white rounded-2xl border border-gray-100 shadow-sm p-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{item.name}</h4>
                    <p className="text-sm text-gray-500">
                      Qty: {item.qty}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <span className="font-bold text-gray-900">
                    ₹{(item.price * item.qty).toLocaleString()}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm text-red-600 hover:text-red-700 font-semibold"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-fit">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-semibold">₹{totalPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-lg font-black mt-4 pt-4 border-t">
              <span>Total</span>
              <span className="text-indigo-600">₹{totalPrice.toLocaleString()}</span>
            </div>
            <button className="mt-6 w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors">
              Checkout
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Cart;
