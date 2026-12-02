import AboutMe from "@/components/sections/AboutMe";
import FAQ from "@/components/sections/FAQ";
import ForWhom from "@/components/sections/ForWhom";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import Problem from "@/components/sections/Problem";
import Signup from "@/components/sections/Signup";
import Testimonials from "@/components/sections/Testimonials";
import WhatYouGet from "@/components/sections/WhatYouGet";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MobileStickyBar from "@/components/MobileStickyBar";
import { SignupModalProvider } from "@/components/SignupModalContext";

export default function HomePage() {
  return (
    <SignupModalProvider>
      <Header />
      <main>
        <Hero />
        <Problem />
        <WhatYouGet />
        <HowItWorks />
        <ForWhom />
        <Testimonials />
        <AboutMe />
        <FAQ />
        <Signup />
      </main>
      <Footer />
      <MobileStickyBar />
    </SignupModalProvider>
  );
}
