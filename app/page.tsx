import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero, LogoCloud, Features, Workflow, Testimonial, CtaBanner } from "@/features/marketing/components";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoCloud />
        <Features />
        <Workflow />
        <Testimonial />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
