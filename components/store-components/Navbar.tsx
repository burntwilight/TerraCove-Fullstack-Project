import { FaMagnifyingGlass } from "react-icons/fa6";
import { IoBagOutline } from "react-icons/io5";
import { BsFillPersonFill } from "react-icons/bs";
import { RxHamburgerMenu } from "react-icons/rx";
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { SignedOut, UserButton, auth } from "@clerk/nextjs";
import Link from "next/link";

interface NavbarProps {
    add: string;
    redirect: string
}

const Navbar: React.FC<NavbarProps> = ({ add, redirect }) => {

    const user = auth()
    console.log(user)
    // TODO MAKE CART TOGGLE BASED ON BAG BUTTON

    return (
        <header className="sticky h-[10vh] w-full top-0 bg-zinc-100 z-50">
            <section id="promotion-slice" className="h-[25%] bg-orange-900  flex justify-center items-center">
                <a 
                    className="text-white capitalize text-xs"
                    href={redirect}
                >
                    {add}
                </a>
            </section>
            <section id="navigation-section" className="w-full h-[75%] flex justify-between items-center px-12 mx-auto">
                <div id="mobile-hamburger" className="lg:hidden flex flex-1 justify-start items-center pr-2">
                    <RxHamburgerMenu size={20} />
                </div>
                <div id="navbar-left" className="flex items-center">
                    
                <a className="text-2xl text-black h-8" href="">
                    {/* TODO ADD TREE IMAGE ON HOVER */}
                    {/* <span className="hidden group-hover:inline-block">
                        <img className="transition-all duration-300 ease-in-out" src="../icon.png" width={'16px'} alt="Tree Image" />
                    </span> */}
                    TerraCove
                </a>
                </div>
                <nav id="navbar-middle" className="hidden lg:flex items-center ml-6">
                    <ul className="flex items-center whitespace-nowrap">
                        <li 
                            className=""
                        >
                            <a className="group relative text-lg text-black p-6" href="/all">
                                Shop
                                <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-neutral-800" />
                            </a>
                            
                        </li>
                        <li className="">
                            <a className="group relative text-lg text-black p-6" href="/best-sellers">
                                Best Selling
                                <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-black" />
                            </a>
                        </li>
                        <li>
                            <a className="group relative text-lg text-black p-6" href="/winter">
                                Winter
                                <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-black" />
                            </a>
                        </li>
                        <li>
                            <a className="group relative text-lg text-black p-6" href="/spring">
                                Spring
                                <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-black" />
                            </a>
                        </li>
                        <li>
                            <a className="group relative text-lg text-black p-6" href="/summer">
                                Summer
                                <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-black" />
                            </a>
                        </li>
                        <li>
                            <a className="group relative text-lg text-black p-6" href="/fall">
                                Fall
                                <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-black" />
                            </a>
                        </li>
                        <li>
                            <a className="group relative text-lg text-black p-6" href="/sale">
                                Sale
                                <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-black" />
                            </a>
                        </li>
                    </ul>
                </nav>
                <nav id="navbar-right" className="max-lg:flex max-lg:flex-1 max-lg:justify-end">
                    <ul className="flex justify-end items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6">
                        <li className="hidden lg:flex">
                            <button className="text-black h-5 w-5">
                                <FaMagnifyingGlass size={20} />
                            </button>
                        </li>
                        <li className="flex justify-center items-center h-5 w-5">
                            <button 
                                className="text-black h-5 w-5 flex justify-center items-center"
                                // onClick={() => {toggleCart}}
                            >
                                <IoBagOutline size={22} />
                            </button>
                        </li>
                        <SignedOut>
                            <li className="h-5 w-5 border border-black rounded-full flex justify-center items-center p-4">
                                <Link href={'/sign-in'}>
                                    <BsFillPersonFill size={24}/>
                                </Link>
                            </li>
                        </SignedOut>
                        { user.userId &&
                            <li className="h-5 w-5 flex justify-center items-center p-2">
                                <Link
                                    href={'/seller/dashboard'}
                                >
                                    <MdOutlineSpaceDashboard size={20} />
                                </Link>
                            </li>
                        }
                        <li className="">
                            <UserButton
                                afterSignOutUrl='/'
                            />
                        </li>
                        { user.userId &&
                            <li className="h-5 w-5 flex justify-center items-center p-4">
                                <Link
                                    href={'/seller/dashboard'}
                                >
                                    <MdOutlineSpaceDashboard size={20} />
                                </Link>
                            </li>
                        }
                    </ul>
                </nav>
            </section>
        </header>
    );
}
 
export default Navbar;