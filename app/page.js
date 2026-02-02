import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import TokenSale from "@/components/TokenSale";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import BlogSection from "@/components/BlogSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import DownloadApp from "@/components/DownloadApp";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <TokenSale />
      <Team />
      <Testimonials />
      <DownloadApp/>
      <BlogSection />
      <Contact />
      {/* <Footer /> */}
    </>
  );
}
