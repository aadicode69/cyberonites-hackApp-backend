const sendResponse = (res, status, message, data = null) => {
  return res.json({
    status,
    message,
    data
  });
};

module.exports = sendResponse;
