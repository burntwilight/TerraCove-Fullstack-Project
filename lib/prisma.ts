import { PrismaClient } from '@prisma/client'
import { withAccelerate } from '@prisma/extension-accelerate'

const prisma = new PrismaClient()
    .$extends(withAccelerate())
// declare global {
//     var prisma: PrismaClient | undefined
// };

// const prisma = globalThis.prisma || new PrismaClient()

// if (process.env.NODE_ENV !== 'production') {
//     globalThis.prisma = prisma
// };



export default prisma