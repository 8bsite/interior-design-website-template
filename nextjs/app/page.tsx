import Nav from '@/components/sections/Nav';
import Method from '@/components/sections/Method';
import Alphabet from '@/components/sections/Alphabet';
import Rooms from '@/components/sections/Rooms';
import Voices from '@/components/sections/Voices';
import Prices from '@/components/sections/Prices';
import Paints from '@/components/sections/Paints';
import Light from '@/components/sections/Light';
import Sittings from '@/components/sections/Sittings';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Method />
        <Alphabet />
        <Rooms />
        <Voices />
        <Prices />
        <Paints />
        <Light />
        <Sittings />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
