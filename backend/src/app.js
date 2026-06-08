const express = require("express");
const path = require("path");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const { checkForAuthenticationCookie } = require("./middlewares/auth");

const app = express();
const PORT = process.env.PORT || 5000;

// Connect Database
connectDB();

// Middlewares
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthenticationCookie("token"));

// Static Files
app.use("/uploads", express.static(path.resolve("./public/uploads")));

// API Routes
app.use("/api/v1/blog", require("./routes/blog"));
app.use("/api/v1/user", require("./routes/user")); // Added user routes for login/signup

// Start Server
app.listen(PORT, () => {
  console.log(`Server started on PORT ${PORT}`);
});