import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import FloatingTab from "@/components/FloatingTab";
import Hero from "@/components/sections/hero";
import Services from "@/components/sections/services";
import WhyChooseUs from "@/components/sections/whychooseus";
import Industries from "@/components/sections/industries";
import Trust from "@/components/sections/trust";
import TechStack from "@/components/sections/techstack";
import Process from "@/components/sections/process";
import Funnels from "@/components/sections/funnels";
import Products from "@/components/sections/products";
import Portfolio from "@/components/sections/portfolio";
import Vision from "@/components/sections/vision";
import Contact from "@/components/sections/contact";
import Footer from "@/components/footer";
import Faq from "@/components/sections/faq";
import { pageMeta } from "@/lib/seo";
import ChatWidget from "@/components/ChatWidget";

export const metadata: Metadata = {
  ...pageMeta({
    path: "/",
    title: "Arutech Consultancy | AI, App & Digital Marketing Agency",
    description:
      "Grow your business with AI development, mobile apps, websites, automation, Google Ads, SEO and digital marketing from Arutech, India.",
  }),
  // Homepage title already carries the brand, so skip the " | Arutech" template.
  title: { absolute: "Arutech Consultancy | AI, App & Digital Marketing Agency" },
};

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Navbar />
      <FloatingTab />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Industries />
      <Trust />
      <TechStack />
      <Process />
      {/* <Funnels /> */}
      <Products />
      <Portfolio />
      <Vision />
      <Faq />
      <Contact />
      <Footer />
      <ChatWidget />
    </main>
  );
}
