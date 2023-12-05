import prisma from "@/lib/prisma"

const getFilteredItems = async (filterName: string) => {
    try {

        if (!filterName.trim()) {
            throw new Error("Category name cannot be empty.");
        }        
        
        // Find the category by name to get its ID
        const category = await prisma.categories.findFirst({
            where: {
                name: filterName,
            },
            select: {
                id: true,
            },
        });

        if (!category) {
            throw new Error(`Category '${filterName}' not found.`);
        }

        // Use the category ID to filter items
        const filteredResults = await prisma.items.findMany({
            where: {
                categoryId: category.id,
            },
        });



        return filteredResults;
    } catch (error: any) {
        console.error(error);
        throw new Error(`Error retrieving items from the database: ${error.message}`);
    } finally {
        await prisma.$disconnect();
    }
};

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