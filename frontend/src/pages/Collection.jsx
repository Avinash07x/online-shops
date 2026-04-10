import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

const Collection = () => {
  const [collection, setCollection] = useState([]);
  const [sorted, setSorted] = useState([]);
  const [sortBy, setSortBy] = useState("default");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch("/api/frotendproducts", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token ?? ""}`,
      },
    })
      .then((res) => res.json())
      .then((result) => {
        const data = result.data || [];
        setCollection(data);
        setSorted(data);
        if (result.message === "No token provided") navigate("/");
        else if (result.message === "Invalid token or expired token")
          toast.error(result.message);
      })
      .catch((err) => console.log(err));
  }, [navigate]);

  useEffect(() => {
    let list = [...collection];
    if (sortBy === "price-asc") list.sort((a, b) => a.ProductPrice - b.ProductPrice);
    if (sortBy === "price-desc") list.sort((a, b) => b.ProductPrice - a.ProductPrice);
    if (sortBy === "name") list.sort((a, b) => a.ProductName.localeCompare(b.ProductName));
    setSorted(list);
  }, [sortBy, collection]);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#f9f8f6", minHeight: "100vh" }}>

      {/* Hero Header */}
      <div style={{ padding: "3rem 2rem 2rem", borderBottom: "0.5px solid #e0dfd8" }}>
        <p style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "#999", marginBottom: 10 }}>
          New Season · 2026
        </p>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 2.8rem)", fontWeight: 700, lineHeight: 1.1 }}>
          The Best <em style={{ fontWeight: 400 }}>Collection</em>
        </h1>
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 16 }}>
          <span style={{ fontSize: 13, color: "#888" }}>{sorted.length} items</span>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#888" }}>
            Sort by
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{ border: "0.5px solid #ddd", background: "#fff", fontSize: 13, padding: "4px 8px", borderRadius: 6, cursor: "pointer" }}
            >
              <option value="default">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: "5px",
          background: "#f9f8f6",
          padding: "2px",
          margin: "10px",
        }}
      >
        {sorted.length === 0 ? (
          <p style={{ padding: "4rem 2rem", color: "#aaa", fontSize: 14 }}>No products found.</p>
        ) : (
          sorted.map((product) => (
            <Link
              key={product._id}
              to={`/singlecollection/${product._id}`}
              style={{ textDecoration: "none", color: "inherit", display: "block", background: "#fff" }}
            >
              {/* Image */}
              <div style={{ aspectRatio: "3/4", overflow: "hidden", background: "#f3f2ee" }}>
                <img
                  src={product.ProductImage ? `/uploads/${product.ProductImage}` : "/placeholder.png"}
                  alt={product.ProductName}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>

              {/* Info */}
              <div style={{ padding: "1rem 1.25rem 1.25rem" }}>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1rem",
                    fontWeight: 700,
                    marginBottom: 4,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {product.ProductName}
                </h3>
                <p
                  style={{
                    fontSize: 12,
                    color: "#777",
                    lineHeight: 1.5,
                    marginBottom: 10,
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {product.ProductDescription}
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 15, fontWeight: 500 }}>
                    ₹ {Number(product.ProductPrice).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default Collection;