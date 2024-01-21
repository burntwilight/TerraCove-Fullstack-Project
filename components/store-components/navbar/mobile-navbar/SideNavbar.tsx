import { AnimatePresence, motion } from 'framer-motion';
import { Dispatch, SetStateAction, useState } from 'react';
import { SignedIn, SignedOut, UserButton } from '@clerk/nextjs';
import SignOutButton from '@/components/seller-components/SignOutButton';
import { BsFillPersonFill } from 'react-icons/bs';
import Link from 'next/link';

interface SideNavbarProps {
    isOpen: boolean;
    onClose: () => void;
}

const SideNavbar: React.FC<SideNavbarProps> = ({ isOpen, onClose }) => {
    const [selected, setSelected] = useState(0);

    const handleClose = () => {
        onClose();
    };

    return (
        <>
            <div
                className={`fixed top-0 left-0 h-screen w-full bg-background text-foreground py-2 px-6 flex flex-col z-50 ${
                    isOpen ? 'block' : 'hidden'
                }`}
            >
                <button
                    className='
                  text-foreground 
                  hover:text-accent-foreground
                  flex
                  justify-end
                  transition-all
                '
                    onClick={handleClose}
                >
                    <div className='flex items-center justify-center hover:bg-accent rounded-full p-2 transition-all'>
                        <svg
                            viewBox='0 0 24 24'
                            width='18px'
                            height='18px'
                            fill='none'
                        >
                            <path
                                stroke='var(--accent-foreground)'
                                strokeWidth='1.5'
                                d='M18.973 5.027L5.028 18.972M5.027 5.027l13.945 13.945'
                            ></path>
                        </svg>
                    </div>
                </button>
                {/* <header
                    id='nav-header'
                    className='flex flex-col items-center mb-8 mt-4'
                >
                    <SignedOut>
                        <Link
                            className='flex justify-center items-center space-x-2'
                            href='/sign-in'
                        >
                            <BsFillPersonFill size={24} />
                            <p className='leading-4 text-secondary-foreground'>
                                Login/Register
                            </p>
                        </Link>
                    </SignedOut>
                    <UserButton afterSignOutUrl='/' />
                </header> */}
                <nav
                    id='nav-vertical'
                    className='h-fit w-full flex flex-col justify items-start gap-6 mb-auto'
                >
                    <NavItem
                        selected={selected === 0}
                        id={0}
                        setSelected={setSelected}
                        href={'/'}
                    >
                        <div className='flex items-center'>
                            <h1 className='leading-5 flex ml-4 text-primary-foreground'>
                                Home
                            </h1>
                        </div>
                    </NavItem>
                    <NavItem
                        selected={selected === 1}
                        id={1}
                        setSelected={setSelected}
                        href={'/collections/all'}
                    >
                        <div className='flex items-center'>
                            <h1 className='leading-5 flex ml-4 text-primary-foreground'>
                                Shop
                            </h1>
                        </div>
                    </NavItem>
                    <NavItem
                        selected={selected === 2}
                        id={2}
                        setSelected={setSelected}
                        href={'/seller/dashboard'}
                    >
                        <div className='flex items-center'>
                            <h1 className='leading-5 flex ml-4 text-primary-foreground'>
                                Sellers
                            </h1>
                        </div>
                    </NavItem>
                </nav>
                {/* <SignedIn>
                    <div className='flex justify-center'>
                        <div className='flex justify-center'>
                            <SignOutButton />
                            <p className='leading-5 text-md ml-2 text-destructive-foreground'>
                                Sign out
                            </p>
                        </div>
                    </div>
                </SignedIn> */}
            </div>
        </>
    );
};

const NavItem = ({
    children,
    selected,
    id,
    setSelected,
    href,
}: {
    children: JSX.Element;
    selected: boolean;
    id: number;
    setSelected: Dispatch<SetStateAction<number>>;
    href: string;
}) => {
    return (
        <motion.a
            className={`w-full p-3 text-xl ${
                selected
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary hover:bg-accent text-secondary-foreground'
            } rounded-md transition-colors relative`}
            onClick={() => setSelected(id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={href}
        >
            <span className='block relative z-10'>{children}</span>
            <AnimatePresence>
                {selected && (
                    <motion.span
                        className='absolute inset-0 rounded-md z-0'
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                    ></motion.span>
                )}
            </AnimatePresence>
        </motion.a>
    );
};

export default SideNavbar;
