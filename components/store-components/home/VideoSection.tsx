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
            className='relative w-full h-auto max-h-[75vh] overflow-hidden mb-12'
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

            <div className='flex justify-center flex-col absolute left-1/2 -translate-x-1/2 sm:-translate-x-0 top-1/2 -translate-y-1/2 sm:translate-y-0 sm:top-1/4 sm:right-[10%] sm:transform-none z-10 uppercase whitespace-nowrap'>
                <p className='text-md sm:text-2xl lg:text-3xl text-background sm:mb-2 sm:text-left text-center'>
                    now available
                </p>
                <h2 className='uppercase text-5xl sm:text-7xl lg:text-9xl text-background sm:text-left text-center sm:mb-2'>
                    Winter
                </h2>
                <Button
                    className='border uppercase text-center sm:mt-2'
                    size={'lg'}
                    variant={'default'}
                >
                    <Link href={'/collections/winter'}>shop now</Link>
                </Button>
            </div>
        </section>
    );
};

export default VideoSection;
