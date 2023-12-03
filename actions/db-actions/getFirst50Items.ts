import prisma from "@/lib/prisma"

const getFirst50Items = async () => {
    try {
        const getFirst50Items = await prisma.items.findMany({
            take: 50
        })
        return getFirst50Items
    } catch (error) {
        console.error(error)
        throw new Error('Error retrieving items from the database')
    } finally {
        await prisma.$disconnect()
    }
}

export default getFirst50Items;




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