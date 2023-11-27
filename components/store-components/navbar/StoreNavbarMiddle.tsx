const StoreNavbarMiddle = () => {

    return ( 
        <nav id="navbar-middle" className="hidden lg:flex items-center ml-6">
            <ul className="flex items-center whitespace-nowrap">
                <li 
                    className=""
                >
                    <a className="group relative text-lg text-black px-3 py-6 xl:py-6 xl:px-6" href="/collections/all">
                        Shop
                        <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-neutral-800" />
                    </a>
                    
                </li>
                <li className="">
                    <a className="group relative text-lg text-black px-3 py-6 xl:py-6 xl:px-6" href="/collections/best-sellers">
                        Best Selling
                        <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-black" />
                    </a>
                </li>
                <li>
                    <a className="group relative text-lg text-black px-3 py-6 xl:py-6 xl:px-6" href="/collections/winter">
                        Winter
                        <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-black" />
                    </a>
                </li>
                <li>
                    <a className="group relative text-lg text-black px-3 py-6 xl:py-6 xl:px-6" href="/collections/spring">
                        Spring
                        <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-black" />
                    </a>
                </li>
                <li>
                    <a className="group relative text-lg text-black px-3 py-6 xl:py-6 xl:px-6" href="/collections/summer">
                        Summer
                        <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-black" />
                    </a>
                </li>
                <li>
                    <a className="group relative text-lg text-black px-3 py-6 xl:py-6 xl:px-6" href="/collections/fall">
                        Fall
                        <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-black" />
                    </a>
                </li>
                <li>
                    <a className="group relative text-lg text-black px-3 py-6 xl:py-6 xl:px-6" href="/collections/sale">
                        Sale
                        <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-black" />
                    </a>
                </li>
            </ul>
        </nav>
    );
}
 
export default StoreNavbarMiddle;