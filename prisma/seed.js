const bcrypt = require('bcrypt')
const prisma = require('../src/config/prisma')
const { Role } = require('@prisma/client')

async function seed() {
  const email = 'superadmin@hackathon.com'

  const exists = await prisma.user.findUnique({ where: { email } })
  if (exists) {
    console.log('SUPER_ADMIN already exists')
    return
  }

  const hash = await bcrypt.hash('ChangeThisPassword@123', 12)

  await prisma.user.create({
    data: {
      name: 'Super Admin',
      email,
      passwordHash: hash,
      role: Role.SUPER_ADMIN
    }
  })

  console.log('SUPER_ADMIN created')
}

seed()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect()
    process.exit(0)
  })
