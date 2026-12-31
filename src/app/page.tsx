import { Build } from "@/components/Build";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { Team } from "@/components/Team";
import { Tools } from "@/components/Tools";
import { Work } from "@/components/Work";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main id="top">
        <Build />
        <Work />
        <Team />
        <Tools />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
