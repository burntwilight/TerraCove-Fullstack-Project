'use client'

import { AnimatePresence, motion } from "framer-motion";
import { Dispatch, SetStateAction, useState } from "react";
import { AiOutlineHome } from 'react-icons/ai'
import { FaSignOutAlt } from "react-icons/fa";
import { SignOutButton, UserButton } from "@clerk/nextjs";
import { BsListCheck, BsBook, BsGraphUpArrow } from "react-icons/bs";

interface SellerMobileNavbarProps {
    sellerName: string;
}

const SellerMobileNavbar: React.FC<SellerMobileNavbarProps> = ({ sellerName }) => {
    const [selected, setSelected] = useState(0);
  
    return (
        <motion.div 
          className="
            absolute 
            w-[80%] 
            h-screen 
            z-50 
            bg-teal-100 
            py-2 
            px-6 
            flex 
            flex-col
          "
          // animate={}
        >
          <header id="nav-header" className="flex flex-col items-center mb-4">
              <UserButton
                  afterSignOutUrl='/'
              />
              <a className="pl-2 text-xl text-neutral-800 mt-4" href="">
                  {sellerName}
              </a>
          </header>
          <nav id="nav-vertical" className="h-fit w-full flex flex-col justify items-start gap-6 mb-auto">
            <NavItem selected={selected === 0} id={0} setSelected={setSelected}>
                <div className="flex items-center">
                    <AiOutlineHome />
                    <h1 className="leading-5 flex ml-4">Home</h1>
                </div>
                
                
            </NavItem>
            <NavItem selected={selected === 1} id={1} setSelected={setSelected}>
                <div className="flex items-center">
                    <BsListCheck />
                    <h1 className="leading-5 flex ml-4">Listings</h1>
                </div>
            </NavItem>
            <NavItem selected={selected === 2} id={2} setSelected={setSelected}>
                <div className="flex items-center">
                    <BsBook />
                    <h1 className="leading-5 flex ml-4">Orders</h1>
                </div>
            </NavItem>
            <NavItem selected={selected === 3} id={3} setSelected={setSelected}>
                <div className="flex items-center">
                    <BsGraphUpArrow />
                    <h1 className="leading-5 flex ml-4">Stats</h1>
                </div>
            </NavItem>
          </nav>
          <div className="flex justify-start items-end">
            <SignOutButton>
              <button className="rotate-180 flex flex-row-reverse"><FaSignOutAlt size={20} /></button>
            </SignOutButton>
          </div>
        </motion.div>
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
        className="w-full p-3 text-xl bg-white hover:bg-teal-100 rounded-md transition-colors relative"
        onClick={() => setSelected(id)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="block relative z-10">{children}</span>
        <AnimatePresence>
          {selected && (
            <motion.span
              className="absolute inset-0 rounded-md bg-gray-500 z-0"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            ></motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    );
};

export default SellerMobileNavbar;