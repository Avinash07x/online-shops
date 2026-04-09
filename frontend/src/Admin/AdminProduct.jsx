import React, { useEffect, useState } from "react";
import Left from "./Left";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";

const AdminProduct = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch Products
  useEffect(() => {
    fetch("/api/adminallproducts")
      .then((res) => res.json())
      .then((result) => {
        setProducts(result || []);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  // ✅ Delete Product
  function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    fetch(`/api/adminproductdelete/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        setProducts((prev) => prev.filter((item) => item._id !== id));
      })
      .catch((err) => console.log(err));
  }

  return (
    <div className="flex flex-col items-center gap-3 w-auto mt-5">
      <Left />

      {/* Right */}
      <div className="w-11/12">
        <h1 className="text-4xl font-bold text-sky-600 my-4">
          Product Management👤
        </h1>

        <Link to={"/addadminproducts"}>
          <Button variant="contained" color="warning">
            Add Product Here ..😍
          </Button>
        </Link>

        <div className="relative overflow-x-auto shadow-md sm:rounded-lg w-full my-8">
          
          {/* 🔄 Loading */}
          {loading ? (
            <div className="p-6 text-center text-xl font-semibold">
              Loading products...
            </div>
          ) : products.length === 0 ? (
            <div className="bg-slate-300 p-4">
              <h1 className="text-center text-3xl font-bold">
                No Products Here..🫤
              </h1>
            </div>
          ) : (
            <table className="w-full text-sm text-left text-gray-500">
              
              {/* Header */}
              <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                <tr>
                  <th className="px-6 py-3">Image</th>
                  <th className="px-6 py-3">Name</th>
                  <th className="px-6 py-3">Description</th>
                  <th className="px-6 py-3">Price</th>
                  <th className="px-6 py-3">Rating</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">BestSeller</th>
                  <th className="px-6 py-3">Update</th>
                  <th className="px-6 py-3">Delete</th>
                </tr>
              </thead>

              {/* Body */}
              <tbody>
                {products.map((item) => (
                  <tr
                    key={item._id} // ✅ KEY FIX
                    className="bg-white border-b hover:bg-gray-50"
                  >
                    {/* Image */}
                    <td className="p-4">
                      <img
                        src={
                          item?.ProductImage
                            ? `/uploads/${item.ProductImage}`
                            : "/placeholder.png"
                        }
                        alt="Product"
                        className="w-16 md:w-24 rounded"
                        onError={(e) =>
                          (e.target.src = "/placeholder.png")
                        }
                      />
                    </td>

                    {/* Name */}
                    <td className="px-6 py-4 font-semibold text-gray-900">
                      {item.ProductName}
                    </td>

                    {/* Description */}
                    <td className="px-6 py-4">
                      {item.ProductDescription}
                    </td>

                    {/* Price */}
                    <td className="px-6 py-4">
                      ₹ {item.ProductPrice}
                    </td>

                    {/* Rating */}
                    <td className="px-6 py-4">
                      {item.ProductRating}
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      {item.ProductStatus}
                    </td>

                    {/* BestSeller */}
                    <td className="px-6 py-4">
                      {item.ProductBestSeller ? "Yes" : "No"}
                    </td>

                    {/* Update */}
                    <td className="px-6 py-4">
                      <Link to={`/adminproductupdate/${item._id}`}>
                        <Button variant="contained" color="success">
                          Update
                        </Button>
                      </Link>
                    </td>

                    {/* Delete */}
                    <td className="px-6 py-4">
                      <Button
                        variant="contained"
                        color="error"
                        onClick={() => handleDelete(item._id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminProduct;