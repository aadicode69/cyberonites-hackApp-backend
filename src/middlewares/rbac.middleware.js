const sendResponse = require("../utils/sendResponse");

const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return sendResponse(res, false, "Access denied", null);
    }
    next();
  };
};

module.exports = { allowRoles };
