const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})

const sendVerificationEmail = async (to, token) => {
  const link = `http://192.168.1.14:4000/auth/verify-email?token=${token}`

  await transporter.sendMail({
    from: `"Hackathon" <${process.env.EMAIL_USER}>`,
    to,
    subject: 'Verify your email',
    html: `
      <h3>Email Verification</h3>
      <p>Click below to verify your account:</p>
      <a href="${link}">${link}</a>
    `
  })
}

module.exports = { sendVerificationEmail }
