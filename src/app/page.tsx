import Header from '@/components/Header/Header';
import Hero from '@/components/Hero/Hero';
import Experience from '@/components/Experience/Experience';
import Work from '@/components/Work/Work';
import Stack from '@/components/Stack/Stack';
import Education from '@/components/Education/Education';
import Contact from '@/components/Contact/Contact';
import Footer from '@/components/Footer/Footer';

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#experience">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Experience />
        <Work />
        <Stack />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
