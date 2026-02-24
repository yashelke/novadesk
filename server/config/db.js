// require('dotenv/config')

// const { PrismaClient } = require('../node_modules/.prisma/client')
// const { PrismaNeon } = require('@prisma/adapter-neon')

// const adapter = new PrismaNeon({
//   connectionString: process.env.DATABASE_URL,
// })

// const prisma = new PrismaClient({ adapter })

// module.exports = prisma


// // import 'dotenv/config'
// // import { PrismaClient } from '@prisma/client'

// // const prisma = new PrismaClient()

// // export default prisma

import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { PrismaNeon } from '@prisma/adapter-neon'

const adapter = new PrismaNeon({
  connectionString: process.env.DATABASE_URL,
})

const prisma = new PrismaClient({ adapter })

export default prisma