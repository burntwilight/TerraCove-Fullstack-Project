import { motion } from "framer-motion";

interface SearchInputProps {
  isOpen: boolean;
}

const SearchInput: React.FC<SearchInputProps> = ({ isOpen }) => {
    const variants = {
        initial: { opacity: 0, x: -20 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20 },
    };

    return isOpen ? (
        <motion.div 
            className="relative flex items-center"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={variants}
        >
            <input
                type="text"
                placeholder="Search for products"
                className="px-4 py-2 border border-gray-300 focus:outline-none focus:border-gray-500 rounded-l-md w-64"
            />
            <motion.button 
                className="bg-orange-900 text-white px-4 py-2 rounded-r-md hover:bg-amber-950"
                onClick={()=>{}}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}                
            >
                Search
            </motion.button>
        </motion.div>
    ) : null;
};

export default SearchInput;