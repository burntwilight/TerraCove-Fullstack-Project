import prisma from '@/lib/prisma';

const getFirst50Items = async () => {
    try {
        const getFirst50Items = await prisma.items.findMany({
            take: 50,
        });
        return getFirst50Items;
    } catch (error) {
        console.error(error);
        throw new Error('Error retrieving first 50 items from the database');
    } finally {
        await prisma.$disconnect();
    }
};

export default getFirst50Items;
