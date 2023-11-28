import { AnimatePresence, motion } from "framer-motion";
import { Dispatch, SetStateAction, useState } from "react";
import { SignedOut, UserButton } from "@clerk/nextjs";
import SignOutButton from "@/components/seller-components/SignOutButton";
import { BsFillPersonFill } from "react-icons/bs";
import Link from "next/link";
import Backdrop from "./Backdrop";

interface SideNavbarProps {
    isOpen: boolean,
    onClose: () => void
}

const SideNavbar: React.FC<SideNavbarProps> = ({ isOpen, onClose }) => {
    const [selected, setSelected] = useState(0);

    const handleClose = () => {
        onClose();
    }

    return (
      <div>
        <div className={`fixed top-0 left-0 h-screen w-[200px] bg-teal-100 py-2 px-6 flex flex-col z-50 ${isOpen ? 'block' : 'hidden'}`}>
            <button 
                className="
                  text-black 
                  hover:text-gray-700 
                  absolute 
                  top-2 
                  right-4
                  transition-all 
                  duration-300
                "
                onClick={handleClose}
            >
              <div className="flex items-center justify-center hover:bg-white rounded-full p-2 transition-all">
                <svg 
                  viewBox="0 0 24 24" 
                  width="18px" 
                  height="18px" 
                  fill="none"
                >
                  <path 
                    stroke="currentColor" 
                    stroke-width="1.5" 
                    d="M18.973 5.027L5.028 18.972M5.027 5.027l13.945 13.945">
                  </path>
                </svg>
              </div>
            </button>
            <header id="nav-header" className="flex flex-col items-center mb-4 mt-4">
                <SignedOut>
                  <Link className="flex justify-center items-center space-x-2" href='/sign-in'>
                    <BsFillPersonFill
                        size={24}
                    />
                    <p className="leading-4">Login/Register</p>
                  </Link>
                </SignedOut>
                <UserButton
                    afterSignOutUrl='/'
                />
            </header>
          <nav id="nav-vertical" className="h-fit w-full flex flex-col justify items-start gap-6 mb-auto">
            <NavItem selected={selected === 0} id={0} setSelected={setSelected}>
                <div className="flex items-center">
                    
                    <h1 className="leading-5 flex ml-4">Home</h1>
                </div>
            </NavItem>
            <NavItem selected={selected === 1} id={1} setSelected={setSelected}>
                <div className="flex items-center">
                 
                    <h1 className="leading-5 flex ml-4">Listings</h1>                </div>
            </NavItem>
            <NavItem selected={selected === 2} id={2} setSelected={setSelected}>
                <div className="flex items-center">
                 
                    <h1 className="leading-5 flex ml-4">Orders</h1>                </div>
            </NavItem>
            <NavItem selected={selected === 3} id={3} setSelected={setSelected}>
                <div className="flex items-center">
                
                    <h1 className="leading-5 flex ml-4">Stats</h1>                </div>
            </NavItem>
          </nav>
          <div className="flex justify-start items-end">
                <div className="w-full flex justify-evenly">
                    <SignOutButton />
                    <Link href={'/'} className="leading-5 text-md pl-4">Home</Link>
                </div>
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
      className="w-full p-3 text-xl bg-text hover:bg-gray-500 rounded-md transition-colors relative"
      onClick={() => setSelected(id)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="block relative z-10">{children}</span>
      <AnimatePresence>
        {selected && (
          <motion.span
            className="absolute inset-0 rounded-md bg-white z-0"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
          ></motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

export default SideNavbar;