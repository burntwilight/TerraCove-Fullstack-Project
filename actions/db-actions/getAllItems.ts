import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

const getAllItems = async () => {
    try {
        const allItems = await prisma.items.findMany()
        // console.log(allItems)
        return allItems
    } catch (error) {
        console.error(error)
        throw new Error('Error retrieving items from the database')
    } finally {
        await prisma.$disconnect()
    }
}

export default getAllItems;




// This is the Product model in my schema.prisma
// 
// model Products {
//     id          Int          @id @default(autoincrement())
//     name        String
//     description String
//     price       Float
//     imageUrl    String
//     category    Categories   @relation(fields: [categoryId], references: [id])
//     categoryId  Int
//     Orders      Orders?      @relation(fields: [ordersId], references: [id])
//     ordersId    Int?
//     OrderItems  OrderItems[]
  
//     @@index([categoryId])
//     @@index([ordersId])
//  }