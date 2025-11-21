import jwt from "jsonwebtoken";
import User from "../Models/UserModel.js";

export const ProtectedRoute = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;
    if (!token) {
      return res.status(401).send("Access Denied. No token provided.");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded) {
      return res.status(401).send("Invalid token.");
    }

    const existingUser = await User.findById(decoded.userId).select("-Password");
    if (!existingUser) {
      return res.status(404).send("User not found.");
    }

    req.user = existingUser;
    next();
  } catch (error) {
    console.log(error);
    res.status(500).send("Server error");
  }
};
