"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "./Container";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, smoothEase } from "@/lib/animations";

const heroImages = [
    {
        id: "img1",
        src: "/images/carousel (1).jpg",
        alt: "Tea & beverages",
    },
    {
        id: "img2",
        src: "/images/carousel (2).jpg",
        alt: "Pastries",
    },
    {
        id: "img3",
        src: "/images/carousel (3).jpg",
        alt: "Latte art",
    },
    {
        id: "img4",
        src: "/images/carousel (4).jpg",
        alt: "Cafe interior",
    },
    {
        id: "img5",
        src: "/images/carousel (5).jpg",
        alt: "Coffee brewing",
    },
];

export default function Hero() {
    const [images, setImages] = useState(heroImages);

    const [touchStart, setTouchStart] = useState<number | null>(null);
    const [touchEnd, setTouchEnd] = useState<number | null>(null);

    const minSwipeDistance = 50;

    const onTouchStart = (e: React.TouchEvent) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientX);
    };

    const onTouchMove = (e: React.TouchEvent) => setTouchEnd(e.targetTouches[0].clientX);

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;
        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;

        if (isLeftSwipe) {
            handleNext();
        } else if (isRightSwipe) {
            handlePrev();
        }
    };

    const handleNext = () => {
        setImages((prev) => {
            const newArr = [...prev];
            const first = newArr.shift();
            if (first) newArr.push(first);
            return newArr;
        });
    };

    const handlePrev = () => {
        setImages((prev) => {
            const newArr = [...prev];
            const last = newArr.pop();
            if (last) newArr.unshift(last);
            return newArr;
        });
    };

    return (
        <section className="relative pt-28 pb-0 md:pt-36 overflow-hidden">
            <Container>
                {/* Text Content */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="flex flex-col items-center text-center"
                >
                    {/* Google Rating */}
                    <motion.div variants={fadeUp} className="flex items-center gap-2 mb-6 rounded-full px-5 py-2 font-[family-name:var(--font-sans)]" style={{ backgroundColor: "rgba(255, 245, 224, 0.9)" }}>
                        <span className="text-[14px] font-medium text-black">Google:</span>
                        <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#000" stroke="none">
                                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                </svg>
                            ))}
                        </div>
                        <span className="text-[14px] font-bold text-black">(4.2)</span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        variants={fadeUp}
                        className="font-[family-name:var(--font-sans)] text-[40px] md:text-[56px] font-bold leading-[1.1] tracking-[-0.01em] text-black"
                    >
                        Brewed to perfection
                    </motion.h1>

                    {/* Subtext */}
                    <motion.p variants={fadeUp} className="mt-4 max-w-md text-base text-neutral-700">
                        Your perfect spot for coffee, pastries, and more.
                    </motion.p>

                    {/* CTA Button */}
                    <motion.div variants={fadeUp}>
                        <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }} className="inline-block mt-6">
                            <Link
                                href="#menu"
                                className="inline-flex items-center justify-center rounded-full bg-black px-8 py-3 font-[family-name:var(--font-sans)] text-base font-medium text-[#fff]"
                                style={{ color: "#ffffff" }}
                            >
                                Explore menu
                            </Link>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </Container>

            {/* 5-Card Carousel */}
            <div className="relative mt-10">
                {/* Desktop: 5-card grid */}
                <div className="hidden md:grid grid-cols-[0.7fr_1.2fr_1.6fr_1.2fr_0.7fr] gap-4 items-end px-6 max-w-[1400px] w-full mx-auto" style={{ height: "clamp(400px, 45vw, 550px)" }}>
                    {images.map((img, index) => {
                        const isCenter = index === 2;
                        const isOuter = index === 0 || index === 4;
                        return (
                            <motion.div
                                layout
                                key={img.id}
                                initial={false}
                                animate={{
                                    height: isCenter ? "100%" : isOuter ? "60%" : "80%",
                                    opacity: isOuter ? 0.5 : isCenter ? 1 : 0.8,
                                    filter: isOuter ? "blur(1px)" : "blur(0px)",
                                    boxShadow: isCenter ? "0 25px 60px rgba(0,0,0,0.18)" : "0 0px 0px rgba(0,0,0,0)",
                                    scale: 1,
                                    zIndex: isCenter ? 10 : isOuter ? 1 : 5,
                                }}
                                transition={{ duration: 0.6, ease: smoothEase }}
                                className="relative w-full rounded-[32px] overflow-hidden"
                                style={{ alignSelf: "flex-end", transformOrigin: "bottom center" }}
                            >
                                <Image
                                    src={img.src}
                                    alt={img.alt}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 90vw, 25vw"
                                    priority={isCenter}
                                />
                            </motion.div>
                        );
                    })}
                </div>

                {/* Mobile: 3-card grid */}
                <div
                    className="md:hidden flex gap-3 px-4 items-end justify-center overflow-hidden cursor-grab active:cursor-grabbing"
                    style={{ height: "380px" }}
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchMove}
                    onTouchEnd={onTouchEnd}
                >
                    {images.map((img, index) => {
                        // Calculate position relative to center (index 2)
                        const offset = index - 2;
                        const isCenter = offset === 0;
                        const isVisible = Math.abs(offset) <= 1;

                        if (!isVisible) return <div key={img.id} className="hidden" />;

                        return (
                            <motion.div
                                layout
                                key={img.id}
                                initial={false}
                                animate={{
                                    height: isCenter ? "100%" : "80%",
                                    opacity: isCenter ? 1 : 0.4,
                                    filter: isCenter ? "blur(0px)" : "blur(2px)",
                                    boxShadow: isCenter ? "0 15px 40px rgba(0,0,0,0.15)" : "0 0px 0px rgba(0,0,0,0)",
                                    scale: 1,
                                    zIndex: isCenter ? 10 : 5,
                                    flex: isCenter ? "0.8" : "0.35",
                                }}
                                transition={{ duration: 0.6, ease: smoothEase }}
                                className="relative rounded-[32px] overflow-hidden"
                                style={{ alignSelf: "flex-end", transformOrigin: "bottom center", width: "100%" }}
                            >
                                <Image
                                    src={img.src}
                                    alt={img.alt}
                                    fill
                                    className="object-cover"
                                    sizes="33vw"
                                    priority={isCenter}
                                />
                            </motion.div>
                        );
                    })}
                </div>

                {/* Radial gradient overlay to fade edges into background */}
                <div
                    className="pointer-events-none absolute inset-0 z-20"
                    style={{
                        background: "radial-gradient(50% 85% at 50% 50%, rgba(255,255,255,0) 39%, rgba(255,254,253,0.13) 58%, rgb(255,251,240) 100%)",
                    }}
                />

                {/* Carousel Nav Arrows */}
                <div className="absolute left-1/2 bottom-6 -translate-x-1/2 flex gap-3 z-30">
                    <button
                        onClick={handlePrev}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-105 active:scale-95"
                        style={{ backgroundColor: "rgba(255, 245, 224, 0.9)", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
                        aria-label="Previous"
                    >
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11.813 14.625 L6.188 9 L11.813 3.375" />
                        </svg>
                    </button>
                    <button
                        onClick={handleNext}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-105 active:scale-95"
                        style={{ backgroundColor: "rgba(255, 245, 224, 0.9)", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
                        aria-label="Next"
                    >
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6.188 14.625 L11.813 9 L6.188 3.375" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
}
