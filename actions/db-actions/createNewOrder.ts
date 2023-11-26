import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

const createNewOrder = async () => {
    try {
        const newOrder = await prisma.products.create({
            data: {}
        })
        console.log(newOrder)
    } catch (error) {
        console.error(error)
        throw error
    } finally {
        await prisma.$disconnect()
    }
}

export default createNewOrder;




// This is the Order model in my schema.prisma
// 
// model Orders {
//     id         Int          @id @default(autoincrement())
//     createdAt  DateTime     @default(now())
//     user       Sellers        @relation(fields: [userId], references: [id])
//     userId     Int
//     products   Products[]
//     OrderItems OrderItems[]
  
//     @@index([userId])
//   }