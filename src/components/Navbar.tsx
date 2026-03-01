"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import Container from "./Container";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed top-0 left-0 right-0 z-50"
        >
            <Container>
                <div
                    className="mt-4 flex items-center justify-between rounded-full px-6 py-4"
                    style={{
                        backgroundColor: "rgba(255, 245, 224, 0.85)",
                        border: "1px solid rgba(255, 255, 255, 0.6)",
                        backdropFilter: "blur(12px)",
                        WebkitBackdropFilter: "blur(12px)",
                    }}
                >
                    {/* Logo */}
                    <Link href="/" className="relative h-10 w-28 shrink-0">
                        <Image
                            src="/images/cafe-logo.png"
                            alt="The Table at Splatter Logo"
                            fill
                            className="object-contain object-left"
                            sizes="150px"
                            priority
                        />
                    </Link>

                    {/* Desktop Nav Links */}
                    <div className="hidden items-center gap-8 font-[family-name:var(--font-sans)] text-sm font-semibold md:flex">
                        <Link href="/#menu" className="transition-opacity hover:opacity-70">Menu</Link>
                        <Link href="/news" className="transition-opacity hover:opacity-70">News</Link>
                        <Link href="/reserve" className="transition-opacity hover:opacity-70 text-primary">Book a Table</Link>
                    </div>

                    {/* Google Rating Badge - Desktop */}
                    <div className="hidden items-center gap-2 md:flex">
                        <span className="font-[family-name:var(--font-sans)] text-xs font-medium" style={{ color: "rgb(111, 111, 111)" }}>Google:</span>
                        <div className="flex items-center gap-1">
                            <span className="font-[family-name:var(--font-sans)] text-sm font-bold">(4.2)</span>
                            <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#000" stroke="none">
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                    </svg>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex flex-col gap-1.5 md:hidden"
                        aria-label="Toggle menu"
                    >
                        <span className={`block h-0.5 w-6 bg-primary transition-transform ${isOpen ? "translate-y-2 rotate-45" : ""}`} />
                        <span className={`block h-0.5 w-6 bg-primary transition-opacity ${isOpen ? "opacity-0" : ""}`} />
                        <span className={`block h-0.5 w-6 bg-primary transition-transform ${isOpen ? "-translate-y-2 -rotate-45" : ""}`} />
                    </button>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div
                        className="mt-2 flex flex-col gap-4 rounded-3xl p-6 font-[family-name:var(--font-sans)] text-sm font-semibold md:hidden"
                        style={{
                            backgroundColor: "rgba(255, 245, 224, 0.95)",
                            border: "1px solid rgba(255, 255, 255, 0.6)",
                            backdropFilter: "blur(12px)",
                        }}
                    >
                        <Link href="/#menu" onClick={() => setIsOpen(false)} className="transition-opacity hover:opacity-70">Menu</Link>
                        <Link href="/news" onClick={() => setIsOpen(false)} className="transition-opacity hover:opacity-70">News</Link>
                        <Link href="/reserve" onClick={() => setIsOpen(false)} className="transition-opacity hover:opacity-70 text-primary">Book a Table</Link>
                    </div>
                )}
            </Container>
        </motion.nav>
    );
}
