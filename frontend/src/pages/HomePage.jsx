import React, { useEffect } from "react";
import Hero from "../components/Hero";
import Policy from "../components/Policy";
import Query from "../components/Query";
import Latest from "./Latest";
import BestSeller from "./BestSeller";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const HomePage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    // 🔴 अगर token ही नहीं है → direct redirect
    if (!token) {
      navigate("/");
      return;
    }

    fetch("/api/homepage", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, // ✅ FIXED
      },
    })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          throw new Error(data.message || "Unauthorized");
        }

        return data;
      })
      .then((result) => {
        if (result.message === "Successfully") {
          navigate("/home");
        }
      })
      .catch((error) => {
        console.log("Error:", error.message);

        if (
          error.message === "No token provided" ||
          error.message === "Invalid token or expired token"
        ) {
          localStorage.removeItem("token"); // 🔥 important
          navigate("/");
        } else {
          toast.error(error.message);
        }
      });
  }, [navigate]);

  return (
    <div>
      <Hero />
      <BestSeller />
      <Latest />
      <Policy />
      <Query />
    </div>
  );
};

export default HomePage;