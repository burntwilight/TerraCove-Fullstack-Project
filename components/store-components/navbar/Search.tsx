'use client'

import { motion } from "framer-motion";
import { useState } from 'react'

const Search = () => {
    const [searchBarOpen, setSearchBarOpen] = useState(false)

    const handleClick = () => {
        setSearchBarOpen(!searchBarOpen);
    };

    const variants = {
        initial: { opacity: 0, x: -20 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20 },
    };

    return (
        <div className="relative flex w-full">
        {searchBarOpen ? (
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
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 1.0 }}                
                >
                    Search
                </motion.button>
            </motion.div>
            ) : null
        }
                <button
                    onClick={handleClick}
                >
                    <svg
                        aria-hidden="true"
                        className="text-black transition-all hover:text-gray-700"
                        focusable="false"
                        viewBox="0 0 24 24"
                        role="img"
                        width="24px"
                        height="24px"
                        fill="none"
                    >
                        {searchBarOpen ? 
                            <path
                            stroke="currentColor"
                            strokeWidth="1"
                            d="M6 18L18 6M6 6l12 12"
                            />                        
                        :
                            <path
                                stroke="currentColor"
                                strokeWidth="1"
                                d="M13.962 16.296a6.716 6.716 0 01-3.462.954 6.728 6.728 0 01-4.773-1.977A6.728 6.728 0 013.75 10.5c0-1.864.755-3.551 1.977-4.773A6.728 6.728 0 0110.5 3.75c1.864 0 3.551.755 4.773 1.977A6.728 6.728 0 0117.25 10.5a6.726 6.726 0 01-.921 3.407c-.517.882-.434 1.988.289 2.711l3.853 3.853"
                            />
                        }   
                    </svg>
                </button>
        </div>
    );
};

export default Search;
