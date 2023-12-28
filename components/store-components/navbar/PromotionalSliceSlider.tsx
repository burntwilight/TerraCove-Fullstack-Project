"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

import { ADDS } from "@/constants/addsData";

const PromotionalSliceSlider: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (ADDS) {
            const intervalId = setInterval(() => {
                setCurrentIndex((prevIndex) => (prevIndex + 1) % ADDS.length);
            }, 10000); // 10 seconds
            return () => clearInterval(intervalId);
        }
    }, [ADDS]);

    if (!ADDS || ADDS.length === 0) {
        return null;
    }

    return (
        <section
            id="promotion-slice"
            className="
            h-[25%] 
            max-w-full 
            overflow-x-hidden 
            bg-orange-900 
            flex 
            justify-center 
            items-center
        "
        >
            <AnimatePresence mode="wait">
                <motion.div
                    key={ADDS[currentIndex].title}
                    initial={{ opacity: 0, x: -400 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 400 }}
                    transition={{ duration: 0.75 }}
                    className="flex justify-center w-[300%]"
                >
                    <Link
                        className="text-white capitalize text-xs tracking-wide"
                        href={ADDS[currentIndex].link}
                    >
                        {ADDS[currentIndex].title}
                    </Link>
                </motion.div>
            </AnimatePresence>
        </section>
    );
};

export default PromotionalSliceSlider;
