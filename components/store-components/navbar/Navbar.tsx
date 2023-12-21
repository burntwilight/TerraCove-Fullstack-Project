'use client'

import { BsFillPersonFill } from "react-icons/bs";
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { motion } from 'framer-motion'
import Link from "next/link";

import StoreNavbarMiddle from "./StoreNavbarMiddle";
import CartButton from "./CartButton";
import HamburgerButton from "./mobile-navbar/HamburgerButton";
import PromotionalSliceSlider from "./PromotionalSliceSlider";
import { useState } from "react";

interface Add {
    title: string,
    link: string
}

interface NavbarProps {
    adds: Add[];
}

const Navbar: React.FC<NavbarProps> = ({ adds }) => {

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
        <header className="sticky h-[10vh] w-full top-0 bg-zinc-100 z-50 border-b">
            <PromotionalSliceSlider 
                adds={adds}
            />
            <section id="navigation-section" className="w-full h-[75%] flex justify-between items-center px-12 mx-auto">
                <div id="mobile-hamburger" className="lg:hidden flex flex-1 justify-start items-center pr-2">
                    <HamburgerButton />
                </div>
                <div id="navbar-left" className="flex items-center">
                    
                <Link className="text-2xl text-black h-8" href="/">
                    TerraCove
                </Link>
                </div>
                <StoreNavbarMiddle />
                <nav id="navbar-right" className="max-lg:flex max-lg:flex-1 max-lg:justify-end">
                    <ul className="flex justify-end items-center gap-2 lg:gap-4 xl:gap-6 ml-2">
                        {/* SEARCH BAR */}
                        <li>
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
                            {/* <Search /> */}
                        </li>
                        <li className="flex justify-center items-center h-5 w-5 ">
                            <CartButton />
                        </li>
                        <SignedOut>
                            <li className="hidden lg:flex justify-center items-center">
                                <Link className="flex justify-center items-center" href='/sign-in'>
                                    <BsFillPersonFill
                                        size={24}
                                    />
                                    <p className="hidden xl:block leading-4 ml-2">Login/Register</p>
                                    
                                </Link>
                            </li>
                        </SignedOut>
                        <SignedIn>
                            <li className="hidden h-5 w-5 lg:flex justify-center items-center p-2">
                                <Link
                                    href={'/seller/dashboard'}
                                >
                                    <MdOutlineSpaceDashboard size={20} />
                                </Link>
                            </li>
                        </SignedIn>
                        <li className="hidden lg:flex">
                            <UserButton
                                afterSignOutUrl='/'
                            />
                        </li>
                    </ul>
                </nav>
            </section>
        </header>
    );
};
 
export default Navbar;