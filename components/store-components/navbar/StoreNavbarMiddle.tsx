import { NAVITEMS } from "@/constants/navItems";

const StoreNavbarMiddle = () => {
    return (
        <nav id="navbar-middle" className="hidden lg:flex items-center ml-6 text-foreground">
            <ul className="flex items-center whitespace-nowrap">
                {NAVITEMS.map((item) => (
                    <li key={item.label} className="">
                        <a
                            className="group relative text-lg px-3 py-6 xl:py-6 xl:px-6"
                            href={item.href}
                        >
                            {item.label}
                            <span className="absolute bottom-4 left-0 h-[2px] w-0 group-hover:w-full transition-all ease-in-out duration-300 bg-foreground" />
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default StoreNavbarMiddle;
