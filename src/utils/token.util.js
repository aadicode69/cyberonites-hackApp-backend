const jwt = require('jsonwebtoken')
const crypto = require('crypto')
const { jwtConfig } = require('../config/jwt')

const signAccessToken = (payload) =>
  jwt.sign(payload, jwtConfig.accessSecret, {
    expiresIn: jwtConfig.accessExpiry
  })

const signRefreshToken = (payload) =>
  jwt.sign(payload, jwtConfig.refreshSecret)

const hashToken = (token) =>
  crypto.createHash('sha256').update(token).digest('hex')

module.exports = {
  signAccessToken,
  signRefreshToken,
  hashToken
}
