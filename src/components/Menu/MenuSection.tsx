"use client";

import Image from "next/image";
import { MenuCategory } from "@/data/menu";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import MenuItem from "./MenuItem";

interface MenuSectionProps {
    category: MenuCategory;
    reversed?: boolean;
    label?: string;
}

export default function MenuSection({ category, reversed = false, label }: MenuSectionProps) {
    return (
        <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className={`flex flex-col gap-4 ${reversed ? "lg:flex-row-reverse" : "lg:flex-row"}`}
        >
            {/* Image with floating label */}
            {category.image && (
                <div className="relative w-full overflow-hidden rounded-3xl lg:w-1/2 shrink-0 group" style={{ aspectRatio: "1/1" }}>
                    <motion.div
                        whileHover={{ scale: 1.03 }}
                        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                        className="absolute inset-0 w-full h-full"
                    >
                        <Image
                            src={category.image}
                            alt={category.imageAlt || category.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 90vw, 50vw"
                        />
                    </motion.div>
                    {/* Floating label pill */}
                    <div className="absolute bottom-4 left-4">
                        <div
                            className="rounded-full px-5 py-2 font-[family-name:var(--font-sans)] text-sm font-bold"
                            style={{
                                backgroundColor: "rgba(255, 251, 242, 0.8)",
                                border: "2px solid rgb(255, 251, 242)",
                            }}
                        >
                            {label || category.title.split(" ")[0]}
                        </div>
                    </div>
                </div>
            )}

            {/* Menu Items - wrapped in a cream background block */}
            <div className="flex-1 rounded-3xl bg-cream-soft p-5 md:p-8 lg:p-10">
                <h3 className="font-[family-name:var(--font-sans)] text-[clamp(20px,3vw,24px)] font-bold tracking-tight">
                    {category.title}
                </h3>
                <div className="mt-4">
                    {category.items.map((item, index) => (
                        <MenuItem
                            key={item.name}
                            item={item}
                            showBorder={index < category.items.length - 1}
                        />
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
