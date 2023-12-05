import prisma from "@/lib/prisma"

const getSingleItem = async (id: number) => {
        try {
            const item = await prisma.items.findUnique({
                where: {
                    id: id
                }
            })
            return item
        } catch (error) {
            console.error(error)
            throw new Error('Error retrieving items from the database')
        } finally {
            await prisma.$disconnect()
        }
}

export default getSingleItem