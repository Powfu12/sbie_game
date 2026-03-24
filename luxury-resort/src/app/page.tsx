import Navbar          from '@/components/Navbar';
import Hero            from '@/components/Hero';
import About           from '@/components/About';
import Restaurant      from '@/components/Restaurant';
import Bungalows       from '@/components/Bungalows';
import BoatTours       from '@/components/BoatTours';
import Gallery         from '@/components/Gallery';
import Testimonials    from '@/components/Testimonials';
import Contact         from '@/components/Contact';
import Footer          from '@/components/Footer';
import ParallaxBanner  from '@/components/ParallaxBanner';
import ScrollProgress  from '@/components/ScrollProgress';
import LoadingScreen   from '@/components/LoadingScreen';

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <LoadingScreen />
      <Navbar />

      <main>
        <Hero />

        <About />

        <ParallaxBanner
          image="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1920&q=80"
          quote="The finest ingredients, the freshest catch, the warmest hospitality — this is the Ksamil Azure promise."
          author="Chef Artan Dervishi, Executive Chef"
        />

        <Restaurant />

        <ParallaxBanner
          image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80"
          quote="Fall asleep to the sound of waves. Wake to a horizon that belongs only to you."
          author="Ksamil Azure, Bungalow Collection"
        />

        <Bungalows />

        <BoatTours />

        <Gallery />

        <ParallaxBanner
          image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
          quote="Albania's Riviera is Europe's last secret — we invite you to discover it with us."
          author="Ksamil Azure, Albanian Riviera"
        />

        <Testimonials />

        <Contact />
      </main>

      <Footer />
    </>
  );
}
