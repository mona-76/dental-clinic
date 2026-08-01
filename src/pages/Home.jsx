import Navbar from "../components/site/Navbar";
import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import Doctors from "../components/sections/Doctors";
import Technology from "../components/sections/Technology";
import SmileGallery from "../components/sections/SmileGallery";
import Testimonials from "../components/sections/Testimonials";
import BookingWizard from "../components/sections/BookingWizard";
import Faq from "../components/sections/Faq";
import Contact from "../components/sections/Contact";
import Footer from "../components/site/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <Services />
      <Doctors />
      <Technology />
      <BookingWizard />
      <Testimonials />
      <SmileGallery />
      <Faq />
      <Contact />
      <Footer />
    </>
  );
}

export default Home;