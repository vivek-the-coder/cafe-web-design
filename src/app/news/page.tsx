import Image from "next/image";
import Link from "next/link";
import { newsArticles } from "@/data/news";
import Container from "@/components/Container";

export default function NewsPage() {
    return (
        <>
            {/* Simple top bar */}
            <nav className="sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-primary/5">
                <Container className="py-4 flex items-center justify-between">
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
                    <Link
                        href="/"
                        className="font-[family-name:var(--font-sans)] text-sm font-medium transition-opacity hover:opacity-70"
                    >
                        ← Back to Home
                    </Link>
                </Container>
            </nav>

            <main className="py-16 md:py-24">
                <Container>
                    <h1 className="font-[family-name:var(--font-sans)] text-[clamp(32px,5vw,48px)] font-semibold">
                        Latest coffee news
                    </h1>
                    <p className="mt-4 max-w-lg text-base leading-relaxed text-secondary">
                        Stay updated with our latest stories, tips, and behind-the-scenes from The Table at Splatter.
                    </p>

                    <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {newsArticles.map((article) => (
                            <Link
                                key={article.slug}
                                href={`/news/${article.slug}`}
                                className="group flex flex-col overflow-hidden"
                            >
                                <div className="relative w-full overflow-hidden rounded-[32px]" style={{ aspectRatio: "4/3" }}>
                                    <Image
                                        src={article.image}
                                        alt={article.imageAlt}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 30vw"
                                    />
                                </div>
                                <div className="mt-4 space-y-2">
                                    <p className="text-sm text-secondary">{article.date}</p>
                                    <h2 className="font-[family-name:var(--font-sans)] text-lg font-semibold leading-tight transition-opacity group-hover:opacity-70">
                                        {article.title}
                                    </h2>
                                </div>
                            </Link>
                        ))}
                    </div>
                </Container>
            </main>
        </>
    );
}
