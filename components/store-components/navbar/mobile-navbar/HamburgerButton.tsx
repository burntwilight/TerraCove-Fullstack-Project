'use client';

import { RxHamburgerMenu } from 'react-icons/rx';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import SideNavbar from './SideNavbar';
import Backdrop from './Backdrop';
import { V0MobileNavbar } from './V0MobileNavbar';

const HamburgerButton = ({ searchBarOpen, setSearchBarOpen }: any) => {
    const [hamburgerIsOpen, setHamburgerIsOpen] = useState(false);

    const handleClick = () => {
        if (searchBarOpen) {
            setSearchBarOpen(false);
        }
        setHamburgerIsOpen(!hamburgerIsOpen);
    };

    return (
        <>
            <AnimatePresence>
                {hamburgerIsOpen && <Backdrop onClick={handleClick} />}
            </AnimatePresence>
            <button onClick={handleClick}>
                <RxHamburgerMenu size={20} />
            </button>
            <AnimatePresence>
                {hamburgerIsOpen && (
                    <motion.div
                        className='z-20 fixed top-0 left-0 h-screen w-fit overflow-hidden'
                        initial={{ x: '-100%' }}
                        animate={{ x: '0%' }}
                        exit={{ x: '-100%' }}
                        transition={{
                            type: 'spring',
                            stiffness: 300,
                            damping: 30,
                        }}
                    >
                        {/* <SideNavbar
                            isOpen={hamburgerIsOpen}
                            onClose={handleClick}
                        /> */}
                        <V0MobileNavbar 
                            isOpen={hamburgerIsOpen}
                            onClose={handleClick}                        
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default HamburgerButton;
