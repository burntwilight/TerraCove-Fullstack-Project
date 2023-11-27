import { AnimatePresence, motion } from "framer-motion";
import { Dispatch, SetStateAction, useState } from "react";
import { SignedOut, UserButton } from "@clerk/nextjs";
import SignOutButton from "@/components/seller-components/SignOutButton";
import { BsFillPersonFill } from "react-icons/bs";
import Link from "next/link";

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
        <div className={`fixed top-0 left-0 h-screen w-[200px] bg-teal-100 py-2 px-6 flex flex-col ${isOpen ? 'block' : 'hidden'}`}>
            <button 
                className="text-gray-500 hover:text-gray-700 absolute top-0 right-0 pr-3" 
                onClick={handleClose}
            >
              <span className="text-2xl">&times;</span>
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
                    {/* <AiOutlineHome />
                    <h1 className="leading-5 flex ml-4">Home</h1> */}
                </div>
            </NavItem>
            <NavItem selected={selected === 1} id={1} setSelected={setSelected}>
                <div className="flex items-center">
                    {/* <BsListCheck />
                    <h1 className="leading-5 flex ml-4">Listings</h1> */}
                </div>
            </NavItem>
            <NavItem selected={selected === 2} id={2} setSelected={setSelected}>
                <div className="flex items-center">
                    {/* <BsBook />
                    <h1 className="leading-5 flex ml-4">Orders</h1> */}
                </div>
            </NavItem>
            <NavItem selected={selected === 3} id={3} setSelected={setSelected}>
                <div className="flex items-center">
                    {/* <BsGraphUpArrow />
                    <h1 className="leading-5 flex ml-4">Stats</h1> */}
                </div>
            </NavItem>
          </nav>
          <div className="flex justify-start items-end">
                <div className="w-full flex justify-evenly">
                    <SignOutButton />
                    <Link href={'/'} className="leading-5 text-md pl-4">Home</Link>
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

export default SideNavbar;