export interface MenuItem {
    name: string;
    price: string;
    description: string;
}

export interface MenuCategory {
    title: string;
    items: MenuItem[];
    image?: string;
    imageAlt?: string;
}

export const coffeeMenu: MenuCategory = {
    title: "Coffee",
    image: "https://framerusercontent.com/images/ffAQuLErAZ9FhPrK3M7QLPo5g.png",
    imageAlt: "Latte art",
    items: [
        { name: "Espresso", price: "₹200", description: "Rich and bold single shot of espresso." },
        { name: "Americano", price: "₹250", description: "Espresso with hot water for a smooth, robust flavor." },
        { name: "Latte", price: "₹320", description: "Espresso with steamed milk and a light layer of foam. Flavors: Vanilla, Caramel, Hazelnut, Mocha." },
        { name: "Cappuccino", price: "₹320", description: "Equal parts espresso, steamed milk, and foam." },
        { name: "Flat White", price: "₹320", description: "Silky microfoam over a double shot of espresso." },
        { name: "Macchiato", price: "₹320", description: "Espresso marked with a dollop of frothy steamed milk." },
        { name: "Mocha", price: "₹320", description: "Espresso, steamed milk, and rich chocolate syrup, topped with whipped cream." },
        { name: "Cold Brew", price: "₹320", description: "Smooth and refreshing cold-brewed coffee, served over ice." },
    ],
};

export const specialtyMenu: MenuCategory = {
    title: "Specialty Lattes",
    image: "https://framerusercontent.com/images/i6aEvR24jRpFkZDao1hmf0YYo.png",
    imageAlt: "Chai Latte",
    items: [
        { name: "Matcha Latte", price: "₹360", description: "Ceremonial grade matcha blended with steamed milk." },
        { name: "Turmeric Latte", price: "₹360", description: "Turmeric, ginger, and cinnamon blended with steamed milk for a healthy boost." },
        { name: "Chai Latte", price: "₹320", description: "Spiced chai tea blended with steamed milk." },
        { name: "Honey Lavender Latte", price: "₹400", description: "Espresso, steamed milk, honey, and a hint of lavender." },
    ],
};

export const teaMenu: MenuCategory = {
    title: "Tea & Other Beverages",
    image: "https://framerusercontent.com/images/rgN0P1vQKsq9ZG5BJOPaR9KY.png",
    imageAlt: "Hot Chocolate",
    items: [
        { name: "Tea", price: "₹250", description: "Selection of black, green, and herbal teas." },
        { name: "Hot Chocolate", price: "₹360", description: "Rich and creamy hot chocolate, topped with whipped cream." },
        { name: "Golden Milk", price: "₹320", description: "Turmeric, ginger, and honey blended with steamed milk." },
        { name: "Iced Tea", price: "₹400", description: "Freshly brewed and chilled, served over ice." },
    ],
};

export const pastryMenu: MenuCategory = {
    title: "Pastries & Baked Goods",
    image: "https://framerusercontent.com/images/PRDfIQEwfBAD6WhfpVujpWW5c.png",
    imageAlt: "Croissant",
    items: [
        { name: "Croissant", price: "₹250", description: "Buttery and flaky, baked fresh daily." },
        { name: "Muffins", price: "₹200", description: "Varieties: Blueberry, Chocolate Chip, Banana Nut." },
        { name: "Scones", price: "₹320", description: "Varieties: Cranberry Orange, Vanilla Bean." },
        { name: "Cookies", price: "₹160", description: "Varieties: Chocolate Chip, Oatmeal Raisin, Double Chocolate." },
        { name: "Brownies", price: "₹250", description: "Rich and fudgy, with a crackly top." },
    ],
};
