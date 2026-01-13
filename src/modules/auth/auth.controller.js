const sendResponse = require("../../utils/sendResponse");
const authService = require("./auth.service");

const register = async (req, res) => {
  const result = await authService.registerService(req.body);
  return sendResponse(res, result.ok, result.message, result.data);
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return sendResponse(res, false, "Email aur password required", null);
  }

  const result = await authService.loginService(email, password);
  return sendResponse(res, result.ok, result.message, result.data);
};

const refresh = async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return sendResponse(res, false, "Refresh token required", null);
  }

  const result = await authService.refreshService(refreshToken);
  return sendResponse(res, result.ok, result.message, result.data);
};

const logout = async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return sendResponse(res, false, "Refresh token required", null);
  }

  const result = await authService.logoutService(refreshToken);
  return sendResponse(res, result.ok, result.message, result.data);
};

const forceLogout = async (req, res) => {
  const { userId } = req.params;

  if (!userId) {
    return sendResponse(res, false, "UserId required", null);
  }

  const result = await authService.forceLogoutService(userId);
  return sendResponse(res, result.ok, result.message, result.data);
};

const verifyEmail = async (req, res) => {
  const { token } = req.query;

  if (!token) {
    return res.redirect(
      `${process.env.EMAIL_VERIFY_REDIRECT_URL}?status=invalid`
    );
  }

  const result = await authService.verifyEmailService(token);

  if (!result.ok) {
    return res.redirect(
      `${process.env.EMAIL_VERIFY_REDIRECT_URL}?status=failed`
    );
  }

  return res.redirect(
    `${process.env.EMAIL_VERIFY_REDIRECT_URL}?status=success`
  );
};

module.exports = {
  register,
  login,
  refresh,
  logout,
  forceLogout,
  verifyEmail
};
