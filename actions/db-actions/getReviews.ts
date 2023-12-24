import prisma from "@/lib/prisma"

const getAllItems = async () => {
    try {
        const reviews = await prisma.reviews.findMany()
        return reviews
    } catch (error) {
        console.error(error)
        throw new Error('Error retrieving reviews from the database')
    } finally {
        await prisma.$disconnect()
    }
}

export default getAllItems;