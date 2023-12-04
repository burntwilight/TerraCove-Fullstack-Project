import { BsFillPersonFill } from "react-icons/bs";
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { SignedIn, SignedOut, UserButton, auth } from "@clerk/nextjs";
import Link from "next/link";

import StoreNavbarMiddle from "./StoreNavbarMiddle";
import CartButton from "./CartButton";
import HamburgerButton from "./mobile-navbar/HamburgerButton";
import SearchBar from "./SearchBar";
import PromotionalSliceSlider from "./PromotionalSliceSlider";

interface Add {
    title: string,
    link: string
}

interface NavbarProps {
    adds: Add[];
    
}

const Navbar: React.FC<NavbarProps> = ({ adds }) => {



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
                        <li>
                            <SearchBar />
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
                        {/* { user &&

                        } */}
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
}
 
export default Navbar;