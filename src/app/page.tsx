import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Services } from "@/components/home/Services";
import { Industries } from "@/components/home/Industries";
import { MediaBuying } from "@/components/home/MediaBuying";
import { LeadGeneration } from "@/components/home/LeadGeneration";
import { Partnerships } from "@/components/home/Partnerships";
import { Contact } from "@/components/home/Contact";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Industries />
      <MediaBuying />
      <LeadGeneration />
      <Partnerships />
      <Contact />
    </main>
  );
}
