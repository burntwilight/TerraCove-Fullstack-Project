'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Dispatch, SetStateAction, useState } from 'react';
import { AiOutlineHome } from 'react-icons/ai';
import { UserButton } from '@clerk/nextjs';
import SignOutButton from '../SignOutButton';
import { BsListCheck, BsBook, BsGraphUpArrow } from 'react-icons/bs';
import Link from 'next/link';
import NextBreadcrumb from '@/components/ui/BreadCrumbs';

interface SellerNavBarProps {
    sellerName: string;
}

const SellerNavBar: React.FC<SellerNavBarProps> = ({ sellerName }) => {
    const [selected, setSelected] = useState(0);

    return (
        <div className='h-screen w-[200px] bg-white py-2 px-6 flex flex-col'>
            <header id='nav-header' className='flex flex-col items-center mb-4'>
                <NextBreadcrumb
                    homeElement={'Home'}
                    separator={<span>|</span>}
                    containerClasses='flex px-4 py-5 sm:px-6 lg:px-8'
                    listClasses='hover:underline mx-2 font-bold'
                    capitalizeLinks
                />
                <UserButton afterSignOutUrl='/' />
                <a
                    className='text-xl text-neutral-800 mt-4 text-center'
                    href=''
                >
                    {sellerName}
                </a>
            </header>
            <nav
                id='nav-vertical'
                className='h-fit w-full flex flex-col justify items-start gap-6 mb-auto'
            >
                <NavItem
                    selected={selected === 0}
                    id={0}
                    setSelected={setSelected}
                >
                    <div className='flex items-center'>
                        <AiOutlineHome />
                        <h1 className='leading-5 flex ml-4'>Home</h1>
                    </div>
                </NavItem>
                <NavItem
                    selected={selected === 1}
                    id={1}
                    setSelected={setSelected}
                >
                    <div className='flex items-center'>
                        <BsListCheck />
                        <h1 className='leading-5 flex ml-4'>Listings</h1>
                    </div>
                </NavItem>
                <NavItem
                    selected={selected === 2}
                    id={2}
                    setSelected={setSelected}
                >
                    <div className='flex items-center'>
                        <BsBook />
                        <h1 className='leading-5 flex ml-4'>Orders</h1>
                    </div>
                </NavItem>
                <NavItem
                    selected={selected === 3}
                    id={3}
                    setSelected={setSelected}
                >
                    <div className='flex items-center'>
                        <BsGraphUpArrow />
                        <h1 className='leading-5 flex ml-4'>Stats</h1>
                    </div>
                </NavItem>
            </nav>
            <div className='flex justify-center'>
                <div className='flex justify-center'>
                    <SignOutButton />
                    <p className='leading-5 text-md ml-2'>Sign out</p>
                </div>
            </div>
        </div>
    );
};

const NavItem = ({
    children,
    selected,
    id,
    setSelected,
}: {
    children: JSX.Element;
    selected: boolean;
    id: number;
    setSelected: Dispatch<SetStateAction<number>>;
}) => {
    return (
        <motion.button
            className='w-full p-3 text-xl bg-white hover:bg-teal-100 rounded-md transition-colors relative'
            onClick={() => setSelected(id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            <span className='block relative z-10'>{children}</span>
            <AnimatePresence>
                {selected && (
                    <motion.span
                        className='absolute inset-0 rounded-md bg-gray-500 z-0'
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                    ></motion.span>
                )}
            </AnimatePresence>
        </motion.button>
    );
};

export default SellerNavBar;
