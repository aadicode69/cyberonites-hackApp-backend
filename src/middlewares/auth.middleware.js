const jwt = require("jsonwebtoken");
const sendResponse = require("../utils/sendResponse");

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return sendResponse(res, false, "Invalid token", null);
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

    // 🔥 FINAL FIX HERE
    req.user = {
      id: decoded.id || decoded.userId,
      role: decoded.role,
      name: decoded.name || null
    };

    return next();
  } catch (err) {
    return sendResponse(res, false, "Invalid token", null);
  }
};

module.exports = authMiddleware;
