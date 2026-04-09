import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { addToCart } from "../features/cartslice/CartSlice";

const SingleCollection = () => {
  const { id } = useParams();
  const dispatchProduct = useDispatch();

  const [singleData, setSingleData] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    fetch(`/api/singleuserproduct/${id}`)
      .then((res) => res.json())
      .then((result) => {
        setSingleData(result.data);
      })
      .catch((err) => console.log(err));
  }, [id]);

  // 🔄 Loading State
  if (!singleData) {
    return <div className="p-6 text-center">Loading...</div>;
  }

  return (
    <div>
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-6xl mx-auto bg-white p-8 rounded-lg shadow-md grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Left: Product Image */}
          <div className="flex justify-center items-center">
            <img
              src={
                singleData.ProductImage
                  ? `/uploads/${singleData.ProductImage}`
                  : "/placeholder.png"
              }
              alt="Product"
              className="rounded-lg object-cover max-h-[400px]"
            />
          </div>

          {/* Right: Product Details */}
          <div>
            <h2 className="text-3xl font-bold mb-2">
              {singleData.ProductName}
            </h2>

            <p className="text-xl text-green-600 font-semibold mb-4">
              ₹ {singleData.ProductPrice}
            </p>

            <p className="text-gray-700 mb-4">
              {singleData.ProductDescription}
            </p>

            {/* Size Options */}
            {singleData.ProductSizes?.length > 0 && (
              <div className="mb-4">
                <h3 className="font-semibold mb-2">Select Size:</h3>

                <div className="flex gap-2">
                  {singleData.ProductSizes.map((value) => (
                    <label
                      key={value}
                      className={`border px-4 py-1 rounded cursor-pointer inline-block ${
                        selectedSize === value
                          ? "bg-blue-600 text-white"
                          : "hover:bg-gray-200"
                      }`}
                    >
                      <input
                        type="radio"
                        name="size"
                        value={value}
                        className="hidden"
                        onChange={() => setSelectedSize(value)}
                      />
                      {value}
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-4 mt-6">
              <button
                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
                onClick={() => {
                  if (
                    singleData.ProductSizes?.length > 0 &&
                    !selectedSize
                  ) {
                    alert("Please select a size");
                    return;
                  }

                  dispatchProduct(
                    addToCart({
                      ...singleData,
                      selectedSize,
                    })
                  );
                }}
              >
                Add to Cart
              </button>

              <button className="border border-red-500 text-red-500 px-6 py-2 rounded hover:bg-red-100 transition">
                Add to Wishlist
              </button>
            </div>

            <hr className="my-10" />

            {/* Product Info */}
            <ul className="text-gray-700 mb-4 list-disc pl-5 space-y-2">
              <li>100% Original product.</li>
              <li>Cash on delivery is available on this product.</li>
              <li>Easy return and exchange policy within 7 days.</li>
            </ul>

          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleCollection;