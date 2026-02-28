import Hero from '@/module/landing/hero';
import About from '@/module/landing/about';
import Services from '@/module/landing/services';
import Contact from '@/module/landing/contact';
import Footer from '@/module/landing/footer';
import Maps from '@/module/landing/maps';
import Client from '@/module/landing/klien';
import TrustSection from '@/module/landing/trustsection';

import TargetMarketSection from '@/module/landing/TargetMarket';
import CoverageSection from '@/module/landing/converage';

export default function Home() {
  return (
    <>
      <Hero />
      <div className='bg-[#070b16]'>
       
      <About />
       <TrustSection />
      <Services />
      <TargetMarketSection />
  
      <CoverageSection />
      <Maps />
      <Client/>
      <Contact />
      <Footer />
      </div>
    </>
  );
}
