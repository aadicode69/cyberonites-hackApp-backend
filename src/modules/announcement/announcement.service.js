const { sendMail } = require("./announcement.mailer");

const sendAnnouncementEmail = async ({
  type,
  subject,
  message,
  html,
  cc,
  bcc
}) => {
  if (!subject) {
    return { ok: false, message: "Subject required", data: null };
  }

  if (type === "TEXT" && !message) {
    return { ok: false, message: "Message required", data: null };
  }

  if (type === "HTML" && !html) {
    return { ok: false, message: "HTML file required", data: null };
  }

  await sendMail({ type, subject, message, html, cc, bcc });

  return { ok: true, message: "Email sent successfully", data: null };
};

module.exports = { sendAnnouncementEmail };
