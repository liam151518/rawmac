import { Enquire } from "@/components/Enquire";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Job } from "@/components/Job";
import { Materials } from "@/components/Materials";
import { Nav } from "@/components/Nav";
import { Network } from "@/components/Network";
import { Principals } from "@/components/Principals";
import { Proof } from "@/components/Proof";
import { StickyBar } from "@/components/StickyBar";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Proof />
        <Job />
        <Materials />
        <Principals />
        <Network />
        <Enquire />
      </main>
      <Footer />
      <StickyBar />
    </>
  );
}
