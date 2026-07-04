import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import WhyUs from '@/components/WhyUs';
import Services from '@/components/Services';
import Gallery from '@/components/Gallery';
import BeforeAfter from '@/components/BeforeAfter';
import VideoSection from '@/components/VideoSection';
import Education from '@/components/Education';
import About from '@/components/About';
import Reviews from '@/components/Reviews';
import Booking from '@/components/Booking';
import Contacts from '@/components/Contacts';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import Preloader from '@/components/Preloader';

export default function Home() {
  return (
    <>
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <WhyUs />
        <Services />
        <Gallery />
        <BeforeAfter />
        <VideoSection />
        <Education />
        <About />
        <Reviews />
        <Booking />
        <Contacts />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
