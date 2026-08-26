import React from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../Features/Cart/cartSlice";
import Navbar from "../Components/Navbar";

const CartPage = () => {
  const cartItems = useSelector((state) => state.cart.items);

  const dispatch = useDispatch();

  // Calculate total
  const total = cartItems.reduce((sum, item) => {
    // Convert "₹ 599" into 599
    const price = Number(
      String(item.price).replace(/[^\d.]/g, "")
    );

    // If quantity is missing, use 1
    const quantity = item.quantity || 1;

    return sum + price * quantity;
  }, 0);

  // Total number of products
  const totalItems = cartItems.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );

  return (
    <>
    <Navbar showSearch={false}/>
    <div className="min-h-screen bg-neutral-100 px-10 py-10">

      <h1 className="text-4xl font-bold mb-8">
        My Cart
      </h1>

      {cartItems.length === 0 ? (
        <div className="flex justify-center items-center py-20">
          <p className="text-2xl text-gray-500">
            Your cart is empty
          </p>
        </div>
      ) : (
        <div className="flex gap-10">

          {/* CART ITEMS */}
          <div className="flex-1 flex flex-col gap-5">

            {cartItems.map((item) => {

              const price = Number(
                String(item.price).replace(/[^\d.]/g, "")
              );

              const quantity = item.quantity || 1;

              const itemTotal = price * quantity;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow-md p-5
                             flex items-center gap-6"
                >

                  {/* IMAGE */}
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-28 h-32 object-cover rounded-xl"
                  />

                  {/* PRODUCT DETAILS */}
                  <div className="flex-1">

                    <h2 className="text-xl font-semibold">
                      {item.title}
                    </h2>

                    <p className="text-gray-600 mt-1">
                      Price: {item.price}
                    </p>

                    {/* QUANTITY */}
                    <div className="flex items-center gap-3 mt-4">

                      <button
                        onClick={() =>
                          dispatch(decreaseQuantity(item.id))
                        }
                        className="w-9 h-9 rounded bg-neutral-800
                                   text-white cursor-pointer"
                      >
                        -
                      </button>

                      <span className="font-semibold text-lg">
                        {quantity}
                      </span>

                      <button
                        onClick={() =>
                          dispatch(increaseQuantity(item.id))
                        }
                        className="w-9 h-9 rounded bg-neutral-800
                                   text-white cursor-pointer"
                      >
                        +
                      </button>

                    </div>

                  </div>

                  {/* ITEM TOTAL + REMOVE */}
                  <div className="text-right">

                    <p className="text-lg font-semibold">
                      ₹{itemTotal.toLocaleString("en-IN")}
                    </p>

                    <button
                      onClick={() =>
                        dispatch(removeFromCart(item.id))
                      }
                      className="text-red-500 mt-4 cursor-pointer
                                 hover:text-red-700"
                    >
                      Remove
                    </button>

                  </div>

                </div>
              );
            })}

          </div>

          {/* ORDER SUMMARY */}
          <div
            className="w-80 h-fit bg-white rounded-2xl
                       shadow-md p-6"
          >

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-3">
              <span>Items</span>

              <span>
                {totalItems}
              </span>
            </div>

            <div
              className="border-t pt-4 flex justify-between
                         text-xl font-bold"
            >
              <span>Total</span>

              <span>
                ₹{total.toLocaleString("en-IN")}
              </span>
            </div>

            <button
              className="w-full mt-6 bg-black text-white
                         py-3 rounded-xl cursor-pointer
                         hover:bg-neutral-700"
            >
              Proceed to Checkout
            </button>

          </div>

        </div>
      )}
    </div>
    </>
  );
};

export default CartPage;