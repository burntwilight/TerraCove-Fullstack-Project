'use client';

import { Button } from '@/components/shadcn-ui/button';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

interface VideoSectionProps {
    video: string;
}

const VideoSection: React.FC<VideoSectionProps> = ({ video }) => {
    const videoRef = useRef<HTMLVideoElement | null>(null);

    useEffect(() => {
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5,
        };

        const handleIntersection: IntersectionObserverCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    if (videoRef.current) {
                        videoRef.current.play();
                    }
                } else {
                    if (videoRef.current) {
                        videoRef.current.pause();
                    }
                }
            });
        };

        const observer = new IntersectionObserver(handleIntersection, options);

        const videoSection = document.getElementById('video-section');
        if (videoRef.current) {
            observer.observe(videoRef.current);
        }

        return () => {
            observer.disconnect();
        };
    }, []);

    // const handleVideoClick = (e: any) => {
    //     console.log(videoRef.current?.paused)
    // if (videoRef.current.paused) {
    //     videoRef.current.play();
    // } else {
    //     videoRef.current.pause();
    // }
    // };

    return (
        <section
            id='video-section'
            className='relative w-full max-h-[90vh] overflow-hidden mb-12'
        >
            <div onClick={() => {}} className='block h-full w-full'>
                <video
                    ref={videoRef}
                    className='w-full h-full object-cover inset-0 z-10 pointer-events-none select-none brightness-75'
                    src={video}
                    muted
                    loop
                />
            </div>

            <div className='absolute top-1/4 right-[10%] translate-y-50 z-10 uppercase line-clamp-3 whitespace-nowrap'>
                <h2 className='text-sm sm:text-lg md:text-2xl lg:text-3xl text-white mb-2'>
                    now available
                </h2>
                <h1 className='text-4xl sm:text-7xl md:text-8xl lg:text-9xl text-white'>
                    Winter
                </h1>
                <Button
                    className='bg-orange-900 border hover:bg-white hover:text-black hover:border-black uppercase text-center mt-2'
                    size={'lg'}
                >
                    <Link href={'/collections/winter'}>shop now</Link>
                </Button>
            </div>
        </section>
    );
};

export default VideoSection;
