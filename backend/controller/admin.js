const AdminProductCollection = require("../models/AdminProduct");
const QueryCollections = require("../models/Query");
const nodemailer = require("nodemailer");

/* ================= MAIL TRANSPORTER ================= */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/* ================= VERIFY SMTP ================= */
transporter.verify((err, success) => {
  if (err) {
    console.log("SMTP ERROR ❌:", err);
  } else {
    console.log("SMTP READY ✅");
  }
});

/* ================= ADD PRODUCT ================= */
const adminproducts = async (req, res) => {
  try {
    const PImage = req.file?.filename;
    const { Title, Desc, Price, Rating, Size, BestSeller } = req.body;

    if (!Title || !Desc || !Price || !Rating || !Size || !BestSeller || !PImage) {
      return res.status(400).json({ message: "All fields are required 🫤" });
    }

    const record = new AdminProductCollection({
      ProductName: Title,
      ProductDescription: Desc,
      ProductPrice: Number(Price),
      ProductRating: Number(Rating),
      ProductSizes: Size,
      ProductBestSeller: JSON.parse(BestSeller),
      ProductImage: PImage,
    });

    await record.save();
    res.status(200).json({ message: "Successfully Insert Product 😍" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error 🫤" });
  }
};

/* ================= GET ALL PRODUCTS ================= */
const adminAllProducts = async (req, res) => {
  try {
    const record = await AdminProductCollection.find().sort({ _id: -1 });
    res.status(200).json(record);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error 🫤" });
  }
};

/* ================= DELETE PRODUCT ================= */
const adminProductDelete = async (req, res) => {
  try {
    const id = req.params.abc;
    await AdminProductCollection.findByIdAndDelete(id);
    res.status(200).json({ message: "Successfully Delete 😉" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error 🫤" });
  }
};

/* ================= SINGLE PRODUCT ================= */
const adminSingleProduct = async (req, res) => {
  try {
    const id = req.params.abc;
    const record = await AdminProductCollection.findById(id);
    res.status(200).json(record);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error 🫤" });
  }
};

/* ================= UPDATE PRODUCT ================= */
const adminNewProductUpdate = async (req, res) => {
  try {
    const id = req.params.abc;
    const { Title, Desc, Price, Rating, Size, BestSeller, PStatus } = req.body;

    await AdminProductCollection.findByIdAndUpdate(id, {
      ProductName: Title,
      ProductDescription: Desc,
      ProductPrice: Number(Price),
      ProductRating: Number(Rating),
      ProductSizes: Size,
      ProductBestSeller: BestSeller,
      ProductStatus: PStatus,
    });

    res.status(200).json({ message: "Successfully Update ✔️" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error 🫤" });
  }
};

/* ================= ADMIN QUERY DATA ================= */
const QueryAdminData = async (req, res) => {
  try {
    const queryData = await QueryCollections.find().sort({ _id: -1 });
    res.status(200).json(queryData);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error 🫤" });
  }
};

/* ================= DELETE QUERY ================= */
const queryDelete = async (req, res) => {
  try {
    const id = req.params.abc;
    await QueryCollections.findByIdAndDelete(id);
    res.status(200).json({ message: "Successfully Delete 👍" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error 🫤" });
  }
};

/* ================= SINGLE QUERY ================= */
const userQueryData = async (req, res) => {
  try {
    const id = req.params.abc;
    const data = await QueryCollections.findById(id);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error 🫤" });
  }
};

/* ================= SEND MAIL REPLY ================= */
const usermailReply = async (req, res) => {
  try {
    const { to, sub, mailBody } = req.body;
    const id = req.params.id; // ✅ FIXED

    if (!to || !sub || !mailBody) {
      return res.status(400).json({ message: "All fields required" });
    }

    console.log("Sending mail to:", to);
    console.log("ID:", id);

    const info = await transporter.sendMail({
      from: `"OnlineShop" <${process.env.EMAIL_USER}>`,
      to,
      subject: sub,
      html: `<p>${mailBody}</p>`,
    });

    console.log("Mail Sent:", info.response);

    // ✅ SAFE UPDATE
    if (id) {
      await QueryCollections.findByIdAndUpdate(id, {
        QueryStatus: "Read",
      });
    }

    res.status(200).json({ message: "Mail Sent Successfully ✅" });
  } catch (error) {
    console.error("Mail Error ❌:", error);

    res.status(500).json({
      message: "Mail sending failed ❌",
      error: error.message,
    });
  }
};

module.exports = {
  adminproducts,
  adminAllProducts,
  adminProductDelete,
  adminSingleProduct,
  adminNewProductUpdate,
  QueryAdminData,
  queryDelete,
  userQueryData,
  usermailReply,
};