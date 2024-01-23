'use client';

import { BsFillPersonFill } from 'react-icons/bs';
import { MdOutlineSpaceDashboard } from 'react-icons/md';
import { SignedIn, SignedOut, UserButton } from '@clerk/nextjs';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';

import StoreNavbarMiddle from './StoreNavbarMiddle';
import CartButton from './CartButton';
import HamburgerButton from './mobile-navbar/HamburgerButton';
import PromotionalSliceSlider from './PromotionalSliceSlider';
import { useState } from 'react';

const Navbar: React.FC = () => {
    const [searchBarOpen, setSearchBarOpen] = useState(false);
    const [searchInputContent, setSearchInputContent] = useState('');

    const handleSearchInputChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setSearchInputContent(e.target.value);
    };

    const handleToggleSearchBar = () => {
        setSearchBarOpen(!searchBarOpen);
    };

    const handleSearchButtonClick = async () => {
        if (searchInputContent.length === 0) {
            return;
        }
        try {
            const response = await fetch('/api/search', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ searchTerm: searchInputContent }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const result = await response.json();
        } catch (error: any) {
            console.error('Error:', error.message);
        }
    };

    const variants = {
        initial: { opacity: 0, y: -20 },
        animate: {
            opacity: 1,
            y: 0,
            transition: { ease: 'easeInOut' },
        },
        exit: { opacity: 0, y: -20 },
    };

    return (
        <div className='relative'>
            <header className='sticky h-[10vh] w-full top-0 bg-background border-b min-w-[300px] overflow-x-hidden z-30'>
                <PromotionalSliceSlider />
                <section
                    id='navigation-section'
                    className='w-full h-[75%] flex justify-between items-center px-12 mx-auto text-foreground relative'
                >
                    <div
                        id='mobile-hamburger'
                        className='lg:hidden flex flex-1 justify-start items-center pr-2'
                    >
                        <HamburgerButton
                            searchBarOpen={searchBarOpen}
                            setSearchBarOpen={setSearchBarOpen}
                        />
                    </div>
                    <div id='navbar-left' className='flex items-center'>
                        <Link className='text-2xl h-8 uppercase' href='/'>
                            TerraCove
                        </Link>
                    </div>
                    <StoreNavbarMiddle />
                    <nav
                        id='navbar-right'
                        className='max-lg:flex max-lg:flex-1 max-lg:justify-end z-0'
                    >
                        <ul className='flex justify-end items-center gap-2 lg:gap-4 xl:gap-6 ml-2 '>
                            {/* SEARCH BAR BUTTONS */}
                            <li>
                                <div className='relative flex w-full'>
                                    <button onClick={handleToggleSearchBar}>
                                        <svg
                                            aria-hidden='true'
                                            className='transition-all hover:text-muted-foreground'
                                            focusable='false'
                                            viewBox='0 0 24 24'
                                            role='img'
                                            width='24px'
                                            height='24px'
                                            fill='none'
                                        >
                                            <path
                                                stroke='currentColor'
                                                strokeWidth='1'
                                                d='M13.962 16.296a6.716 6.716 0 01-3.462.954 6.728 6.728 0 01-4.773-1.977A6.728 6.728 0 013.75 10.5c0-1.864.755-3.551 1.977-4.773A6.728 6.728 0 0110.5 3.75c1.864 0 3.551.755 4.773 1.977A6.728 6.728 0 0117.25 10.5a6.726 6.726 0 01-.921 3.407c-.517.882-.434 1.988.289 2.711l3.853 3.853'
                                            />
                                        </svg>
                                    </button>
                                </div>
                            </li>
                            <li className='flex justify-center items-center h-5 w-5 '>
                                <CartButton />
                            </li>
                            <SignedOut>
                                <li className='hidden lg:flex justify-center items-center'>
                                    <Link
                                        className='flex justify-center items-center'
                                        href='/sign-in'
                                    >
                                        <BsFillPersonFill size={24} />
                                        <p className='hidden xl:block leading-4 ml-2'>
                                            Login/Register
                                        </p>
                                    </Link>
                                </li>
                            </SignedOut>
                            <SignedIn>
                                <li className='hidden h-5 w-5 lg:flex justify-center items-center p-2'>
                                    <Link href={'/seller'}>
                                        <MdOutlineSpaceDashboard size={20} />
                                    </Link>
                                </li>
                            </SignedIn>
                            <li className='hidden lg:flex'>
                                <UserButton afterSignOutUrl='/' />
                            </li>
                        </ul>
                    </nav>
                </section>
            </header>
            {/* Search Bar */}
            <AnimatePresence mode='wait'>
                {searchBarOpen && (
                    <motion.div
                        id='search-bar-container'
                        className='px-12 mx-auto text-foreground flex sm:flex-row flex-col items-center justify-center absolute top-[10vh] h-[125%] max-h-[90vh] w-full bg-background z-20 min-w-[300px] border-b shadow-md'
                        initial='initial'
                        animate='animate'
                        exit='exit'
                        variants={variants}
                    >
                        <div className='flex items-center w-full'>
                            <svg
                                aria-hidden='true'
                                focusable='false'
                                viewBox='0 0 24 24'
                                role='img'
                                width='24px'
                                height='24px'
                                fill='none'
                            >
                                <path
                                    stroke='currentColor'
                                    strokeWidth='1'
                                    d='M13.962 16.296a6.716 6.716 0 01-3.462.954 6.728 6.728 0 01-4.773-1.977A6.728 6.728 0 013.75 10.5c0-1.864.755-3.551 1.977-4.773A6.728 6.728 0 0110.5 3.75c1.864 0 3.551.755 4.773 1.977A6.728 6.728 0 0117.25 10.5a6.726 6.726 0 01-.921 3.407c-.517.882-.434 1.988.289 2.711l3.853 3.853'
                                />
                            </svg>
                            <input
                                id='search-input'
                                type='text'
                                placeholder='Search for products'
                                className='px-4 py-2 focus:outline-none bg-background w-full'
                                value={searchInputContent}
                                onChange={handleSearchInputChange}
                            />
                            {/* X */}
                            <div className='sm:mx-4 w-fit h-fit'>
                                <button
                                    id='x-button'
                                    onClick={() => {
                                        setSearchInputContent('');
                                    }}
                                >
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
                            </div>
                        </div>
                        <motion.button
                            className='z-50 inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full sm:w-auto'
                            onClick={handleSearchButtonClick}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 1.0 }}
                        >
                            Search
                        </motion.button>

                        <button
                            className='sm:pl-4 mb-2 sm:mb-0 pt-1 hover:text-muted-foreground transition-colors'
                            onClick={handleToggleSearchBar}
                        >
                            Cancel
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Navbar;
