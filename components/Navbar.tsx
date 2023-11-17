import { FaMagnifyingGlass } from "react-icons/fa6";
import { IoBagOutline } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";

interface NavbarProps {
    add: string;
}

const Navbar: React.FC<NavbarProps> = ({ add }) => {
    return (
        <header className="sticky h-[10vh] w-full top-0 bg-zinc-400 z-50">
            <section id="promotion-slice" className="h-[25%] bg-gradient-to-r from-lime-700 to-lime-900 flex justify-center items-center">
                <a className="text-white capitalize text-xs">
                    {add}
                </a>
            </section>
            <section id="navigation-section" className="w-full h-[75%] flex justify-between items-center px-12 mx-auto">
                <div id="mobile-hamburger" className="lg:hidden flex flex-1 justify-start items-center">
                    <RxHamburgerMenu size={20} />
                </div>
                <div id="navbar-left" className="flex items-center">
                    
                <a className="text-2xl text-neutral-800 h-8" href="">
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
                            <a className="group relative text-lg text-neutral-800 p-6" href="">
                                Shop
                                <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-neutral-800" />
                            </a>
                            
                        </li>
                        <li className="">
                            <a className="group relative text-lg text-neutral-800 p-6" href="">
                                Best Selling
                                <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-neutral-800" />
                            </a>
                        </li>
                        <li>
                            <a className="group relative text-lg text-neutral-800 p-6" href="">
                                Winter
                                <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-neutral-800" />
                            </a>
                        </li>
                        <li>
                            <a className="group relative text-lg text-neutral-800 p-6" href="">
                                Spring
                                <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-neutral-800" />
                            </a>
                        </li>
                        <li>
                            <a className="group relative text-lg text-neutral-800 p-6" href="">
                                Summer
                                <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-neutral-800" />
                            </a>
                        </li>
                        <li>
                            <a className="group relative text-lg text-neutral-800 p-6" href="">
                                Fall
                                <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-neutral-800" />
                            </a>
                        </li>
                        <li>
                            <a className="group relative text-lg text-neutral-800 p-6" href="">
                                Sale
                                <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-neutral-800" />
                            </a>
                        </li>
                    </ul>
                </nav>
                <nav id="navbar-right" className="max-lg:flex max-lg:flex-1 max-lg:justify-end">
                    <ul className="flex justify-end items-center">
                        <li className="hidden lg:flex p-6">
                            <button className="text-neutral-800 h-5 w-5">
                                <FaMagnifyingGlass size={20} />
                            </button>
                        </li>
                        <li className="h-5 w-5 lg:ml-2">
                            <button className="text-neutral-800 h-5 w-5">
                                <IoBagOutline size={20} />
                            </button>
                        </li>
                    </ul>
                </nav>
            </section>

        </header>
    );
}
 
export default Navbar;