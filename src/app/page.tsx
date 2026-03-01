import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/Menu/MenuSection";
import NewsSection from "@/components/NewsSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import { coffeeMenu, specialtyMenu, teaMenu, pastryMenu } from "@/data/menu";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        {/* Menu Section */}
        <section id="menu" className="py-12 md:py-20">
          <Container>
            <h2 className="mb-6 font-[family-name:var(--font-sans)] text-[clamp(28px,4vw,36px)] font-bold tracking-tight">
              Our Menu
            </h2>
            <div className="flex flex-col gap-4">
              <MenuSection category={coffeeMenu} label="Latte" />
              <MenuSection category={specialtyMenu} reversed label="Chai Latte" />
              <MenuSection category={teaMenu} label="Pastries" />
              <MenuSection category={pastryMenu} reversed label="Croissant" />
            </div>
          </Container>
        </section>

        <NewsSection />
        <AboutSection />
      </main>
      <Footer />
    </>
  );
}
