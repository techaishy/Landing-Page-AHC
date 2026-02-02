import Hero from '@/module/hero/hero';
import About from '@/module/about/about';
import Services from '@/module/layanan/services';
import Contact from '@/module/contact/contact';
import Footer from '@/module/footer/footer';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Contact />
      <Footer />
    </>
  );
}
