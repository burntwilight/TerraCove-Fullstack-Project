import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

const deleteProduct = async () => {
    try {
        const deletedProduct = await prisma.products.create({
            data: {}
        })
        console.log(deletedProduct)
    } catch (error) {
        console.error(error)
        throw error
    } finally {
        await prisma.$disconnect()
    }
}

export default deleteProduct;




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