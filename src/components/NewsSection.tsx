"use client";

import Image from "next/image";
import Link from "next/link";
import { newsArticles } from "@/data/news";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import Container from "./Container";

export default function NewsSection() {
    return (
        <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="py-12 md:py-20"
        >
            <Container>
                <h2 className="font-[family-name:var(--font-sans)] text-[clamp(28px,4vw,36px)] font-bold tracking-tight">
                    Latest coffee news
                </h2>

                <div className="mt-6 md:mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {newsArticles.map((article) => (
                        <Link
                            key={article.slug}
                            href={`/news/${article.slug}`}
                            className="group flex flex-col overflow-hidden rounded-3xl bg-cream-soft transition-shadow hover:shadow-lg"
                        >
                            <div className="relative w-full overflow-hidden rounded-3xl" style={{ aspectRatio: "4/3" }}>
                                <Image
                                    src={article.image}
                                    alt={article.imageAlt}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 30vw"
                                />
                            </div>
                            <div className="p-5 space-y-2">
                                <p className="text-sm" style={{ color: "rgb(111, 111, 111)" }}>{article.date}</p>
                                <h3 className="font-[family-name:var(--font-sans)] text-lg font-bold leading-tight tracking-tight transition-opacity group-hover:opacity-70">
                                    {article.title}
                                </h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </Container>
        </motion.section>
    );
}
