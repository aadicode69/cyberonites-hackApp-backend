const nodemailer = require("nodemailer");
const prisma = require("../../config/prisma");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendMail = async ({ type, subject, message, html, cc, bcc }) => {
  const users = await prisma.user.findMany({ select: { email: true } });
  const userEmails = users.map(u => u.email);

  await transporter.sendMail({
    from: "Cyberonites Club: IntrusionX SE",
    cc,
    bcc: [...userEmails, ...bcc],
    subject,
    text: type === "TEXT" ? message : undefined,
    html: type === "HTML" ? html : undefined
  });
};

module.exports = { sendMail };
