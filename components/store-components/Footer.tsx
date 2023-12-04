import { BsFacebook, BsInstagram, BsTiktok } from "react-icons/bs";


const Footer = () => {
    return (
        <footer className="pb-6">
            <div id="footer-container" className="flex flex-col mx-12 mt-12 pt-12 border-t border-t-black">
                <section className="flex flex-wrap justify-between pb-6">
                    <div>
                        <h1 className="text-xl pb-4">
                            About
                        </h1>
                        <ul className="text-md">
                            <li>
                                <a href="/news">News
                                </a>
                            </li>
                            <li>
                                <a href="/contact">Careers
                                </a>
                            </li>
                            <li><a href="/about">About
                                </a>
                            </li>
                            <li>
                                <a href="/mission">Mission
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h1 className="text-xl pb-4">
                            Resources
                        </h1>
                        <ul className="text-md">
                            <li>
                                <a href="#">
                                    Get Help
                                </a>
                            </li>
                            
                        </ul>
                    </div>
                    <div>
                        <h1 className="text-xl pb-4">
                            Social Media
                        </h1>
                        <ul className="text-md flex justify-center">
                            <div className="pr-2">
                                <a className="
                                    flex 
                                    justify-center 
                                    items-center 
                                    w-8 
                                    h-8  
                                    border 
                                    rounded-full
                                    hover:bg-black
                                    hover:text-white
                                    transition-all ease-in-out duration-300
                                    " 
                                    href="https://www.tiktok.com/@terracove"
                                    target="_blank"
                                >
                                    <BsTiktok size={20} />
                                </a>
                            </div>
                            <div className="pr-2">
                                <a  className="
                                    flex 
                                    justify-center 
                                    items-center 
                                    w-8 
                                    h-8  
                                    border 
                                    rounded-full
                                    hover:bg-black
                                    hover:text-white
                                    transition-all ease-in-out duration-300
                                    "
                                    href="https://www.instagram.com/eco.terracove"
                                    target="_blank"
                                >
                                    <BsInstagram size={20} />
                                </a>
                            </div>
                            <div className="pr-2">
                                <a 
                                    className="
                                    flex 
                                    justify-center 
                                    items-center 
                                    w-8 
                                    h-8  
                                    border 
                                    rounded-full
                                    hover:bg-black
                                    hover:text-white
                                    transition-all ease-in-out duration-300
                                    "
                                    href="https://www.facebook.com/profile.php?id=100087734389122"
                                    target="_blank"
                                >
                                    <BsFacebook size={20} />
                                </a>
                            </div>
                        </ul>
                    </div>
                </section>
                <section className="flex flex-wrap justify-end items-center sm:items-end">
                    {/* <div className="pr-2 text-2xl">
                        TerraCove
                    </div> */}
                    <div className="text-sm">
                        <a href="#">Terms of Use</a>
                        <a href="#"> | Privacy</a>
                        <a href="#"> | Site Index</a>
                        <a href="#"> | Ad Choices</a>
                        <strong className="">&nbsp;©{new Date().getFullYear()} TerraCove. All rights reserved</strong>
                    </div>
                </section>
            </div>
        </footer>
    );
}
 
export default Footer;