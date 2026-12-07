import AboutUs from "@/components/AboutUs";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Leadership from "@/components/Leadership";
import Products from "@/components/Products";
import Solutions from "@/components/Solutions";

export default function Home() {
  return (
    <main>
      <Hero />
      <Solutions />
      <AboutUs />
      <Leadership />
      <Products />
      <Contact />
    </main>
  );
}
