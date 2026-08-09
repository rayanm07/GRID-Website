import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Stats from "@/components/sections/stats";
import WhyJoin from "@/components/sections/why-join";
import Departments from "@/components/sections/departments";
import HowItWorks from "@/components/sections/how-it-works";
import Rules from "@/components/sections/rules";
import Apply from "@/components/sections/apply";
import FAQ from "@/components/sections/faq";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Stats />
        <WhyJoin />
        <Departments />
        <HowItWorks />
        <Rules />
        <Apply />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
