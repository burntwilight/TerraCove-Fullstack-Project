import prisma from "@/lib/prisma"

const getSearchResults = async (searchTerm: string) => {
        try {
            const searchResults = await prisma.items.findMany({
                where: {
                    name: {
                        contains: searchTerm
                    }
                }
            })
            
            return searchResults
        } catch (error) {
            console.error(error)
            throw new Error('Error retrieving items from the database')
        } finally {
            await prisma.$disconnect()
        }
}

export default getSearchResults