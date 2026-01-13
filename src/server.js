const app = require('./app')

const PORT = 4000

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend running on port http://0.0.0.0:${PORT}...✅`)
})
