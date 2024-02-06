import prisma from "@/lib/prisma"

const getAllItems = async () => {
    try {
        const allItems = await prisma.items.findMany()
        return allItems
    } catch (error) {
        console.error(error)
        throw new Error('Error retrieving select items from the database')
    } finally {
        await prisma.$disconnect()
    }
}

export default getAllItems;