const service = require("./announcement.service");
const sendResponse = require("../../utils/sendResponse");

const parseEmails = (val) => {
  if (!val) return [];
  if (Array.isArray(val)) return val;
  if (typeof val === "string") return val.split(",").map(e => e.trim());
  return [];
};

const sendAnnouncement = async (req, res) => {
  const { type, subject, message, html, cc, bcc } = req.body;

  // ✅ priority: file > html string
  let finalHtml = null;
  if (type === "HTML") {
    if (req.file) {
      finalHtml = req.file.buffer.toString("utf-8");
    } else if (html) {
      finalHtml = html;
    }
  }

  const result = await service.sendAnnouncementEmail({
    type,
    subject,
    message,
    html: finalHtml,
    cc: parseEmails(cc),
    bcc: parseEmails(bcc)
  });

  return sendResponse(res, result.ok, result.message, result.data);
};

module.exports = { sendAnnouncement };
