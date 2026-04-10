import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { cartTotal, deleteCartValue } from "../features/cartslice/CartSlice";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";

const Cart = () => {
  const cartValue = useSelector((state) => state.Cart.cart);
  const TotalValue = useSelector((state) => state.Cart);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(cartTotal());
  }, [cartValue, dispatch]);

  function handlePayment() {
    const amount = TotalValue.Price;

    fetch(`/api/create-order`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ amount, currency: "INR", receipt: "receipt#1" }),
    })
      .then((res) => res.json())
      .then((order) => {
        const options = {
          key: "rzp_test_5Je13nR9dWaC7o",
          amount: order.amount,
          currency: order.currency,
          name: "E-Commerce Store",
          description: "Secure Payment",
          order_id: order.id,
          handler: function (response) {
            fetch("/api/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            })
              .then((res) => res.json())
              .then((result) => {
                result.success
                  ? toast.success("Payment Successful 🎉")
                  : toast.error("Payment Failed 😐");
              });
          },
          theme: { color: "#6366f1" },
        };

        const razor = new window.Razorpay(options);
        razor.open();
      });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">

      {/* Heading */}
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
        🛒 Your Cart
      </h1>

      {cartValue.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20 animate-fadeIn">
          <h2 className="text-3xl font-semibold text-gray-700 mb-4">
            Your Cart is Empty 😢
          </h2>
          <Link
            to="/collection"
            className="px-6 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="max-w-5xl mx-auto bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow-xl">

          {/* Items */}
          {cartValue.map((item) => (
            <div
              key={item._id}
              className="flex items-center justify-between border-b py-4 hover:scale-[1.02] transition duration-300"
            >
              <div className="flex items-center gap-4">
                <img
                  src={`/uploads/${item.ProductImage}`}
                  alt=""
                  className="w-24 h-24 object-contain rounded-lg shadow"
                />

                <div>
                  <h2 className="font-semibold text-lg text-gray-800">
                    {item.ProductName}
                  </h2>
                  <p className="text-gray-500">
                    ₹{item.ProductPrice}
                  </p>
                </div>
              </div>

              <div className="text-center">
                <span className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-sm">
                  Qty: {item.quantity}
                </span>
                <p className="font-bold mt-2 text-gray-800">
                  ₹{item.quantity * item.ProductPrice}
                </p>
              </div>

              <button
                onClick={() => dispatch(deleteCartValue(item._id))}
                className="px-3 py-1 bg-red-100 text-red-500 rounded hover:bg-red-200 transition"
              >
                Remove
              </button>
            </div>
          ))}

          {/* Summary */}
          <div className="mt-8 text-right">
            <h2 className="text-lg font-semibold text-gray-700">
              Total Items: {TotalValue.Quantity}
            </h2>
            <h2 className="text-2xl font-bold text-gray-900 mt-2">
              Total: ₹{TotalValue.Price}
            </h2>

            <button
              onClick={handlePayment}
              className="mt-5 px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full shadow-lg hover:scale-105 hover:shadow-xl transition duration-300"
            >
              🚀 Proceed to Checkout
            </button>
          </div>
        </div>
      )}

      {/* Animation */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn {
            animation: fadeIn 0.8s ease-in-out;
          }
        `}
      </style>
    </div>
  );
};

export default Cart;