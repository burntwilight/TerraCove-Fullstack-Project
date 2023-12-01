import prisma from "@/lib/prisma"

const getFilteredItems = async (filter: string) => {
        try {
            const filteredResults = await prisma.categories.findMany({
                where: {
                    name: {
                        contains: filter
                    }
                }
            })
            return filteredResults
        } catch (error: any) {
            console.error(error)
            throw new Error(`Error retrieving items from the database: ${error.message}`)
        } finally {
            await prisma.$disconnect()
        }
}

export default getFilteredItems

// This is the Categories and Items model in my schema.prisma
// 
// model Categories {
//     id       Int        @id @default(autoincrement())
//     name     String
//     Items Items[]
//   }
  
//   model Items {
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
//   }