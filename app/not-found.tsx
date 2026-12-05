import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you were looking for doesn't exist or has moved.",
  robots: { index: false, follow: true },
};

const popular: { label: string; href: string; desc: string }[] = [
  { label: "Services", href: "/#services", desc: "AI, apps, web, automation and marketing" },
  { label: "Products", href: "/products", desc: "GPS Camera, Freenoo, Prajna AI and more" },
  { label: "Projects", href: "/projects", desc: "Work we've delivered for clients" },
  { label: "Blog", href: "/blog", desc: "Guides on AI and digital growth" },
];

export default function NotFound() {
  return (
    <main className="bg-white">
      <Navbar />
      <section className="pt-36 pb-20 px-6 bg-gradient-to-br from-orange-50 via-white to-amber-50/40">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-display text-7xl lg:text-8xl font-bold text-orange-500 tracking-tight mb-4">404</p>
          <h1 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight mb-4">
            This page doesn&apos;t exist
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            The link may be broken or the page may have moved. Try one of these instead:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl shadow-md transition-all"
            >
              Go to homepage
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 bg-white hover:border-gray-400 text-gray-800 text-sm font-semibold rounded-xl transition-all"
            >
              Contact us
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 text-left">
            {popular.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:border-orange-200 hover:shadow-md transition-all"
              >
                <span className="block font-semibold text-gray-900">{p.label} →</span>
                <span className="block text-sm text-gray-600 mt-1">{p.desc}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
