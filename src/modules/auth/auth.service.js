const bcrypt = require("bcrypt");
const prisma = require("../../config/prisma");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const { jwtConfig } = require("../../config/jwt");
const {
  isValidEmail,
  isValidPassword,
} = require("../../utils/validation.util");
const { sendVerificationEmail } = require("../../utils/mail.util");
const { Role } = require("@prisma/client");

const hashToken = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");


/* ================= REGISTER ================= */
const registerService = async (data = {}) => {
  const { name, email, password, gender } = data;

  if (!name || !email || !password || !gender) {
    return {
      ok: false,
      message: "Name, email, password and gender are required",
      data: null,
    };
  }

  if (!["MALE", "FEMALE", "OTHER"].includes(gender)) {
    return {
      ok: false,
      message: "Invalid gender value",
      data: null,
    };
  }

  if (!isValidEmail(email)) {
    return { ok: false, message: "Invalid email address", data: null };
  }

  if (!isValidPassword(password)) {
    return {
      ok: false,
      message:
        "Password must be 8 chars, include uppercase, number & special char",
      data: null,
    };
  }

  const exists = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
  });

  if (exists) {
    return { ok: false, message: "Email already exists", data: null };
  }

  const hash = await bcrypt.hash(password, 12);
  const token = crypto.randomUUID();

  await prisma.user.create({
    data: {
      name,
      email: email.toLowerCase(),
      gender,
      passwordHash: hash,
      role: Role.PARTICIPANT,
      isEmailVerified: false,
      emailVerifyToken: token,
    },
  });

  await sendVerificationEmail(email, token);

  return {
    ok: true,
    message: "Registration successful. Verify your email.",
    data: null,
  };
};

/* ================= LOGIN ================= */
const loginService = async (email, password) => {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !user.isActive) {
    return { ok: false, message: "Invalid credentials", data: null };
  }

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    return { ok: false, message: "Invalid credentials", data: null };
  }

  if (!user.isEmailVerified) {
    return { ok: false, message: "Email not verified", data: null };
  }

  const payload = {
    id: user.id,
    role: user.role,
    name: user.name,
  };

  const accessToken = jwt.sign(payload, jwtConfig.accessSecret, {
    expiresIn: jwtConfig.accessExpiry,
  });

  const refreshToken = jwt.sign(payload, jwtConfig.refreshSecret);

  await prisma.refreshToken.create({
    data: {
      userId: user.id,
      tokenHash: hashToken(refreshToken),
      expiresAt: new Date(Date.now() + jwtConfig.refreshExpiryDays * 86400000),
    },
  });

  return {
    ok: true,
    message: "Login successful",
    data: { accessToken, refreshToken },
  };
};

/* ================= REFRESH ================= */
const refreshService = async (refreshToken) => {
  const tokenHash = hashToken(refreshToken);

  const token = await prisma.refreshToken.findFirst({
    where: {
      tokenHash,
      revokedAt: null,
      expiresAt: { gt: new Date() },
    },
    include: { user: true },
  });

  if (!token || !token.user.isActive) {
    return { ok: false, message: "Invalid refresh token", data: null };
  }

  const accessToken = jwt.sign(
    {
      id: token.user.id,
      role: token.user.role,
      name: token.user.name,
    },
    jwtConfig.accessSecret,
    { expiresIn: jwtConfig.accessExpiry }
  );

  return { ok: true, message: "Token refreshed", data: { accessToken } };
};

/* ================= LOGOUT ================= */
const logoutService = async (refreshToken) => {
  await prisma.refreshToken.updateMany({
    where: { tokenHash: hashToken(refreshToken) },
    data: { revokedAt: new Date() },
  });

  return { ok: true, message: "Logged out successfully", data: null };
};

const forceLogoutService = async (userId) => {
  await prisma.refreshToken.updateMany({
    where: { userId },
    data: { revokedAt: new Date() },
  });

  return { ok: true, message: "User logged out from all sessions", data: null };
};

/* ================= VERIFY EMAIL ================= */
const verifyEmailService = async (token) => {
  const user = await prisma.user.findFirst({
    where: { emailVerifyToken: token },
  });

  if (!user) {
    return { ok: false, message: "Invalid verification token", data: null };
  }

  await prisma.user.update({
    where: { id: user.id },
    data: {
      isEmailVerified: true,
      emailVerifyToken: null,
    },
  });

  return { ok: true, message: "Email verified successfully", data: null };
};

/* ================= FIND USER ================= */
const findUserByEmail = async (email) => {
  try {
    return await prisma.user.findUnique({ where: { email } });
  } catch {
    return null;
  }
};

module.exports = {
  registerService,
  loginService,
  refreshService,
  logoutService,
  forceLogoutService,
  verifyEmailService,
  findUserByEmail,
};
