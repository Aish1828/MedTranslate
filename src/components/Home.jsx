import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Upload from "../components/Upload";
import HowItWorks from "../components/HowItWorks";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";


function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
       <Upload/>
      <HowItWorks />
      <Testimonials />
      <Contact />
      <Footer />

    </>
  );
}

export default Home;