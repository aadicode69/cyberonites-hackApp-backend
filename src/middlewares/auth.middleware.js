const sendResponse = require("../utils/sendResponse");

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return sendResponse(res, false, "Token missing");
  }

  try {
    req.user = decoded;
    next();
  } catch (err) {
    return sendResponse(res, false, "Invalid token");
  }
};

module.exports = authMiddleware;
