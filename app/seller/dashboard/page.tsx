'use client'
// import { auth } from "@clerk/nextjs";

import { Button } from "@/components/shadcn-ui/button";
import Overview from '@/components/seller-components/Overview'
import AddItemModal from "@/components/seller-components/seller-modals/AddItemModal";
import SellerNavBar from "@/components/seller-components/navbars/SellerNavbar";
import SellerMobileNavbar from '@/components/seller-components/navbars/SellerMobileNavbar'
import CardSection from "@/components/seller-components/CardSection";
import { RecentSales } from "@/components/seller-components/RecentSales";
import { useState } from "react";

const SellerDashboard = () => {

    // const { userId } = auth()
    const [isAddItemModalOpen, setAddItemModalOpen] = useState(false)

    const openAddItemModal = () => {
        setAddItemModalOpen(true)
    }
    const closeAddItemModal = () => {
        setAddItemModalOpen(false)
    }

    return (
        <div className="w-full h-screen flex overflow-hidden">
            <div className="md:hidden">
                <SellerMobileNavbar
                    sellerName="Dakota's Fashion"
                />
            </div>
            <div className="hidden md:inline">
                <SellerNavBar
                    sellerName="Dakota's Fashion"
                />
            </div>

            <main className="relative flex-1 mx-4 overflow-y-scroll">
                <header className="flex h-[10%] w-full p-2 justify-between">
                    <a 
                        className="text-black capitalize text-lg sm:text-xl lg:text-3xl"
                    >
                        Good morning, Dakota
                        {/* {userId} */}
                    </a>
                    <p 
                        className="hidden md:flex text-black capitalize text-lg sm:text-xl lg:text-3xl"
                    >
                        Seller Dashboard
                    </p>
                </header>
                <section className="h-[90%] w-full flex flex-col justify-between">
                    <div className="w-full">
                        
                        <div className="pb-4">
                            <CardSection />
                        </div>
                        <div className="flex flex-col lg:flex-row">
                            <div className="w-full lg:w-[50%]">
                                <Overview />
                            </div>
                            <div className="w-full lg:w-[50%]">
                                <RecentSales />
                            </div>
                        </div>

                        {/* ACTIONS SECTION */}
                        <div className="w-full h-[10%] flex flex-col justify-center items-center">
                            <h1 className="text-black text-2xl font-bold">Actions</h1>
                            <div className="flex justify-evenly items-center">
                                <Button
                                    className="
                                        bg-gray-500 
                                        border 
                                        hover:bg-white 
                                        hover:text-black 
                                        hover:border-teal-100 
                                        uppercase 
                                        text-center 
                                        mt-4 
                                        mb-2
                                    "
                                    onClick={openAddItemModal}
                                >
                                    Add Item
                                </Button>
                                <Button
                                    className="
                                    bg-gray-500 
                                    border 
                                    hover:bg-white 
                                    hover:text-black 
                                    hover:border-teal-100 
                                    uppercase 
                                    text-center 
                                    mt-4 
                                    mb-2
                                "                                    
                                    onClick={openAddItemModal}
                                >
                                    Delete Item
                                </Button>
                                <Button
                                    className="
                                    bg-gray-500 
                                    border 
                                    hover:bg-white 
                                    hover:text-black 
                                    hover:border-teal-100 
                                    uppercase 
                                    text-center 
                                    mt-4 
                                    mb-2
                                "                                    
                                    onClick={openAddItemModal}
                                >
                                    Update Items
                                </Button>                                
                            </div>

                        </div>
                    </div>
                    
                    <AddItemModal
                        isOpen={isAddItemModalOpen}
                        onClose={closeAddItemModal}
                    />
                </section>
            </main>
        </div>
    );
}
 
export default SellerDashboard;