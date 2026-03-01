"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import Container from "./Container";

export default function Footer() {
    return (
        <motion.footer
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="pb-8"
        >
            <Container>
                <div className="overflow-hidden rounded-[56px] bg-cream-soft">
                    {/* Main Footer Content */}
                    <div className="flex flex-col gap-10 p-8 md:p-12 lg:flex-row lg:p-16">
                        {/* Left Side - Info */}
                        <div className="flex flex-1 flex-col gap-8">
                            {/* Logo + Tagline */}
                            <div className="flex flex-col gap-4">
                                <Link href="/" className="relative h-12 w-32 shrink-0">
                                    <Image
                                        src="/images/cafe-logo.png"
                                        alt="The Table at Splatter Logo"
                                        fill
                                        className="object-contain object-left"
                                        sizes="180px"
                                    />
                                </Link>
                                <h2 className="font-[family-name:var(--font-sans)] text-[clamp(28px,4vw,36px)] font-bold tracking-tight">
                                    Brewed to perfection
                                </h2>
                            </div>

                            {/* Information Grid */}
                            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
                                {/* Opening Hours */}
                                <div className="space-y-3">
                                    <p className="font-[family-name:var(--font-sans)] text-sm font-bold tracking-tight">Opening hours:</p>
                                    <div className="space-y-1 text-sm" style={{ color: "rgb(111, 111, 111)" }}>
                                        <p>Mon - Thu: 11:00 AM - 9:00 PM</p>
                                        <p>Fri - Sat: 11:00 AM - 10:00 PM</p>
                                        <p>Sun: 12:00 PM - 8:00 PM</p>
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="space-y-3">
                                    <p className="font-[family-name:var(--font-sans)] text-sm font-bold tracking-tight">Phone:</p>
                                    <a href="tel:5559876543" className="text-sm hover:underline" style={{ color: "rgb(111, 111, 111)" }}>
                                        (555) 987-6543
                                    </a>
                                </div>

                                {/* Location */}
                                <div className="space-y-3">
                                    <p className="font-[family-name:var(--font-sans)] text-sm font-bold tracking-tight">Location:</p>
                                    <div className="space-y-0.5 text-sm" style={{ color: "rgb(111, 111, 111)" }}>
                                        <p>The Table at Splatter</p>
                                        <p>Opp. Navjivan Nursing Home</p>
                                        <p>Near haveli, Productivity road, Alkapuri</p>
                                        <p>Anand Nagar, Haripura, Vadodara</p>
                                        <p>Gujarat 390007</p>
                                    </div>
                                </div>
                            </div>

                            {/* Social Icons */}
                            <div className="flex gap-3">
                                {[
                                    {
                                        href: "https://www.instagram.com/",
                                        label: "Instagram",
                                        icon: (
                                            <>
                                                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                                            </>
                                        ),
                                    },
                                    {
                                        href: "https://facebook.com/",
                                        label: "Facebook",
                                        icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
                                    },
                                    {
                                        href: "https://x.com/",
                                        label: "Twitter",
                                        icon: <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />,
                                    },
                                ].map(({ href, label, icon }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/5 transition-colors hover:bg-primary/10"
                                    >
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            {icon}
                                        </svg>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Right Side - Map */}
                        <div className="w-full h-52 md:h-[400px] overflow-hidden rounded-3xl lg:w-2/5 shrink-0 lg:border-l lg:border-black/15 lg:pl-10">
                            <iframe
                                src="https://maps.google.com/maps?q=The+Table+at+Splatter,+Vadodara,+Gujarat&z=15&output=embed"
                                className="h-full w-full border-0"
                                title="The Table at Splatter Location"
                                loading="lazy"
                            />
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="mx-8 h-px bg-primary/10 md:mx-12 lg:mx-16" />

                    {/* Bottom Bar */}
                    <div className="flex flex-col items-center justify-between gap-4 px-8 py-6 md:flex-row md:px-12 lg:px-16">
                        <p className="font-[family-name:var(--font-accent)] text-sm font-medium" style={{ color: "rgb(111, 111, 111)" }}>
                            © 2026 The Table at Splatter
                        </p>
                        <div className="flex gap-6 font-[family-name:var(--font-accent)] text-sm font-medium" style={{ color: "rgb(111, 111, 111)" }}>
                            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
                            <Link href="#" className="hover:text-primary transition-colors">Cookies</Link>
                            <Link href="#" className="hover:text-primary transition-colors">Terms & Conditions</Link>
                        </div>
                    </div>
                </div>
            </Container>
        </motion.footer>
    );
}
