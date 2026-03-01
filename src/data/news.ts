export interface NewsArticle {
    title: string;
    date: string;
    slug: string;
    image: string;
    imageAlt: string;
}

export const newsArticles: NewsArticle[] = [
    {
        title: "Exploring the World of Coffee Origins",
        date: "Mar 15, 2024",
        slug: "exploring-the-world-of-coffee-origins",
        image: "https://framerusercontent.com/images/WdPcmK6WsWeWHrhqIJCvdYtA.jpg",
        imageAlt: "Coffee origins",
    },
    {
        title: "5 Ways to Elevate Your Coffee Experience at Home",
        date: "Feb 28, 2024",
        slug: "5-ways-to-elevate-your-coffee-experience-at-home",
        image: "https://framerusercontent.com/images/nuDSHnIFowt4cHh6TTY0cDBAVI.jpg",
        imageAlt: "Coffee packaging lineup",
    },
    {
        title: "Eco-Friendly Practices at The Table at Splatter",
        date: "Feb 6, 2024",
        slug: "eco-friendly-practices-at-latte-haven",
        image: "https://framerusercontent.com/images/7MaKWyyvDSoo5ueFYsJkDl3I.jpg",
        imageAlt: "Eco-friendly cafe practices",
    },
];
