import React, { useEffect, useState } from "react";
import Title from "../components/Title";
import { Link } from "react-router-dom";

const Latest = () => {
  const [latest, setLatest] = useState([]);

  useEffect(() => {
    fetch("/api/latestcollection")
      .then((res) => res.json())
      .then((result) => {
        setLatest(result.data);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="min-h-40 bg-gray-100 p-6">
      <Title text_one={"Latest"} text_two={"Collections"} />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        
        {latest.map((items) => (
          <Link
            key={items._id}
            to={`/singlecollection/${items._id}`}
            className="h-full"
          >
            <div className="bg-white rounded-xl shadow p-4 flex flex-col h-full">

              {/* Image */}
              <div className="w-full h-84 overflow-hidden rounded-md">
                <img
                  src={`/uploads/${items.ProductImage}`}
                  alt={items.ProductName}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow mt-3">
                <h3 className="text-lg font-semibold line-clamp-1">
                  {items.ProductName}
                </h3>

                <p className="text-gray-600 line-clamp-2">
                  {items.ProductDescription}
                </p>

                {/* Price at bottom */}
                <p className="text-blue-600 font-bold mt-auto">
                  ₹ {items.ProductPrice}
                </p>
              </div>

            </div>
          </Link>
        ))}

      </div>
    </div>
  );
};

export default Latest;