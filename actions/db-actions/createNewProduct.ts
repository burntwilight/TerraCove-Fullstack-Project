import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

const createNewProduct = async () => {
    try {
        const newProduct = await prisma.products.create({
            data: {
                name: 'Test',
                description: 'test product 1',
                price: 1.99,
                imageUrl: 'blank',
                categoryId: 1,
            }
        })
        console.log(newProduct)
    } catch (error) {
        console.error(error)
        throw error
    } finally {
        await prisma.$disconnect()
    }
}

export default createNewProduct;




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