const emailRegex =
  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

const passwordRegex =
  /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/

const isValidEmail = (email) =>
  typeof email === 'string' &&
  email.length <= 255 &&
  emailRegex.test(email.trim().toLowerCase())

const isValidPassword = (password) =>
  typeof password === 'string' &&
  passwordRegex.test(password)

module.exports = { isValidEmail, isValidPassword }
