'use client';

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from 'framer-motion';
import Link from "next/link";

interface PromotionalSliceSliderProps {
  adds?: Add[];
}

type Add = {
  title: string;
  link: string;
}

const PromotionalSliceSlider: React.FC<PromotionalSliceSliderProps> = ({ adds }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (adds) {
        const intervalId = setInterval(() => {
          setCurrentIndex((prevIndex) => (prevIndex + 1) % adds.length);
        }, 10000); // 10 seconds
        return () => clearInterval(intervalId);
    }
  }, [adds]);

  if (!adds || adds.length === 0) {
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
                key={adds[currentIndex].title}
                initial={{ opacity: 0, x: -400 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 400}}
                transition={{ duration: .75 }}
                className="flex justify-center w-[300%]"
            >
                <Link 
                    className="text-white capitalize text-xs tracking-wide"        
                    href={adds[currentIndex].link}>
                    {adds[currentIndex].title}
                </Link>
            </motion.div>
        </AnimatePresence>
    </section>
  );
};

export default PromotionalSliceSlider;
