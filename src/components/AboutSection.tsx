"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import Container from "./Container";

export default function AboutSection() {
    return (
        <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="py-12 md:py-20"
        >
            <Container>
                <div className="overflow-hidden rounded-[56px] flex flex-col lg:flex-row bg-cream-soft">
                    {/* Image — takes full half */}
                    <div className="relative w-full lg:w-1/2 shrink-0" style={{ aspectRatio: "1/1" }}>
                        <Image
                            src="https://framerusercontent.com/images/wGH7yhEM7Dvwg5tG7oiMVQd0M.png"
                            alt="The Table at Splatter interior"
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 90vw, 50vw"
                        />
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col justify-center gap-6 p-8 md:p-12 lg:p-16">
                        {/* Logo + Heading */}
                        <div className="flex flex-col items-start gap-4">
                            <div className="relative h-12 w-32 shrink-0">
                                <Image
                                    src="/images/cafe-logo.png"
                                    alt="The Table at Splatter Logo"
                                    fill
                                    className="object-contain object-left"
                                    sizes="128px"
                                />
                            </div>
                            <h2 className="font-[family-name:var(--font-sans)] text-[clamp(28px,4vw,36px)] font-bold tracking-tight">
                                We love coffee
                            </h2>
                        </div>

                        {/* Description */}
                        <div className="space-y-4 text-base leading-relaxed" style={{ color: "rgb(111, 111, 111)" }}>
                            <p>
                                The Table at Splatter is a cozy and welcoming spot in the heart of the city,
                                offering a delightful selection of specialty coffees, fresh pastries,
                                and wholesome meals.
                            </p>
                            <p>Join us for a moment of relaxation and indulgence</p>
                        </div>

                        {/* Location */}
                        <div className="space-y-1">
                            <p className="font-[family-name:var(--font-sans)] text-sm font-bold tracking-tight">Location:</p>
                            <div className="text-sm leading-relaxed text-primary">
                                <p>The Table at Splatter</p>
                                <p>Opp. Navjivan Nursing Home</p>
                                <p>Near haveli, Productivity road, Alkapuri</p>
                                <p>Anand Nagar, Haripura, Vadodara</p>
                                <p>Gujarat 390007</p>
                            </div>
                        </div>

                        {/* CTA */}
                        <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }} className="inline-block mt-2">
                            <Link
                                href="#menu"
                                className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 font-[family-name:var(--font-sans)] text-sm font-semibold text-[#fff]"
                                style={{ color: "#ffffff" }}
                            >
                                Read our story
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </Container>
        </motion.section>
    );
}
