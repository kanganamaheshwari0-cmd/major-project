const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const authMiddleware = async (req, res, next) => {
  
  try {
    const authHeader = req.headers.authorization;

    // Check Authorization header
    
    if (!authHeader) {
      return res.status(401).json({
        message: "Authorization token is required",
      });
    }

    // Get token
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Invalid authorization format",
      });
    }

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Get latest user data from database
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    // Check revoked token
    if (user.revokedTokens.includes(token)) {
      return res.status(401).json({
        message:
          "Token has been revoked. Please login again.",
      });
    }

    // Set complete user information

    req.user = {
      id: user._id.toString(),
      role: user.role,
      name: user.name,
      email: user.email,
    };

    console.log("AUTH USER:", req.user);

    next();
  } catch (error) {
    console.log("Auth middleware error:", error.message);

    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

module.exports = authMiddleware;