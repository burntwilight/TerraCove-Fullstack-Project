import Link from 'next/link';
import React from 'react';
import { Button } from './shadcn-ui/button';

const Construction = ({
  twHeight,
  twLineHeight,
  twBackground,
  imgUrl,
}: {
  twHeight?: string | 'h-full';
  twLineHeight: string;
  twBackground: string;
  imgUrl: string;
}) => {
  return (
    <div className={`block ${twHeight || 'h-full'}`}>
        <div
            className="absolute inset-0 z-0"
            style={{
            backgroundImage: `url(${imgUrl})`,
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            }}
        />
        <div
            className={`absolute inset-0 z-10 ${twBackground}`}
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
            <div className="text-center">
            <h1 className={`font-black text-4xl sm:text-6xl md:text-8xl lg:text-9xl xl:text-10xl text-white bg-clip-text text-transparent ${twLineHeight}`}>
                Site Under Construction
            </h1>
            <p className="text-white mt-4">We are working on something awesome. Stay tuned!</p>
            </div>
        </div>
        <Button className='absolute inset-0 z-30'>
            <Link href={'/'}>Return to Site</Link>
        </Button>
    </div>
  );
};

export default Construction;
