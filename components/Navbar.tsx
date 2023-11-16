

const Navbar = ({}) => {
    return (
        <header className="sticky h-28 w-full top-0 bg-zinc-400">
            <div id="promotion-slice" className="w-full h-[25%] bg-lime-900 flex justify-center items-center">
                <a className="text-white capitalize text-xs">{}shop our best sellers</a>
            </div>
            <div id="navigation-section" className="h-[75%] flex items-center pl-6 pr-6 mx-auto">
                <div id="navbar-left" className="flex items-center">
                    <a className="text-2xl text-neutral-800 h-8" href="">TerraCove</a>
                </div>
                <nav id="navbar-middle" className="flex items-center ml-6">
                    <ul className="flex items-center">
                        <li className="">
                            <a className="text-lg text-neutral-800 p-6" href="">
                                Shop
                            </a>
                        </li>
                        <li>
                            <a className="text-lg text-neutral-800 p-6" href="">
                                Activewear
                            </a>
                        </li>
                    </ul>
                    
                    
                </nav>
                <nav id="navbar-right">
                    
                </nav>
            </div>

        </header>
    );
}
 
export default Navbar;