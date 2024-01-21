import React from 'react';
import { motion } from 'framer-motion';
import Backdrop from './mobile-navbar/Backdrop';

const Search = ({ searchBarOpen }: any) => {
  const variants = {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  return (
    searchBarOpen && (
      <>
        <Backdrop onClick={function (): void {}} />
        <motion.div
          className='flex items-center absolute inset-0'
          initial='initial'
          animate='animate'
          exit='exit'
          variants={variants}
        >
          <input
            type='text'
            placeholder='Search for products'
            className='z-50 px-4 py-2 border border-gray-300 focus:outline-none focus:border-gray-500 rounded-l-md w-64'
          />
          <motion.button
            className='z-50 bg-orange-900 text-white px-4 py-2 rounded-r-md hover:bg-amber-950'
            onClick={() => {}}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 1.0 }}
          >
            Search
          </motion.button>
          {/* X */}
          <button onClick={() => {!searchBarOpen}} >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='16'
              height='16'
              fill='currentColor'
              className='bi bi-x-lg transition-all hover:text-muted-foreground'
              viewBox='0 0 16 16'
            >
              <path d='M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z' />
            </svg>
          </button>
        </motion.div>
      </>
    )
  );
};

export default Search;
