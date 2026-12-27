"use client";

import Image from "next/image";
import { getProduct } from "@/lib/products";

const pearlDrift = getProduct("pearl-drift")!;
import { useScrollReveal } from "@/hooks/useScrollReveal";

function BrowserFrame({ src, alt, url }: { src: string; alt: string; url: string }) {
  return (
    <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
      <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 border-b border-gray-200">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <div className="flex-1 mx-2 px-3 py-1 rounded-md bg-white border border-gray-200 text-[10px] text-gray-400 font-mono truncate">
          {url}
        </div>
      </div>
      <div className="relative w-full aspect-[16/9] overflow-hidden bg-gray-50">
        <Image src={src} alt={alt} fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 50vw" />
      </div>
    </div>
  );
}

export default function Products() {
  const sectionRef = useScrollReveal();

  return (
    <section id="products" ref={sectionRef} className="relative py-14 lg:py-20 bg-white">
      <div className="absolute inset-0 line-grid opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-10">
          <div className="animate-on-scroll inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 border border-orange-200 mb-5">
            <span className="text-xs font-mono text-orange-700 tracking-widest font-semibold uppercase">Our Products</span>
          </div>
          <h2 className="animate-on-scroll delay-100 font-display text-4xl lg:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Tools We&apos;ve{" "}
            <span className="gradient-text">Shipped</span>
          </h2>
          <p className="animate-on-scroll delay-200 text-gray-600 text-lg leading-relaxed">
            Beyond client work, we build and launch our own products — from free utilities to full-scale social platforms.
          </p>
        </div>

        {/* GPS Camera — LIVE */}
        <div className="animate-on-scroll delay-100 card-hover group relative rounded-2xl overflow-hidden border border-teal-200 bg-gradient-to-br from-teal-50 to-white mb-6 shadow-sm hover:shadow-md transition-all">
          <div className="relative z-10 grid lg:grid-cols-2 gap-0">
            <div className="p-8 lg:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://play-lh.googleusercontent.com/mkcy37HWMfstLqs9R5yfi0fpD4DNbJ5QNWLsa3ntFPCpkb5tiUg6LVDKkpCJDeqY-a12JV2O17tQAdISEYkFCQ=w240-h480-rw"
                  alt="GPS Camera app icon"
                  className="w-12 h-12 rounded-xl border border-teal-200"
                />
                <span className="px-2.5 py-1 text-xs font-semibold bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-full">
                  ● LIVE
                </span>
              </div>
              <h3 className="font-display text-3xl font-bold text-gray-900 mb-2">GPS Camera</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-5 max-w-sm">
                Stamp every photo with GPS coordinates, address, date and time. Built for site surveys, inspections, deliveries and field work — no account, no ads, photos stay on your phone.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {["Location Stamp", "Verified Capture", "Works Offline", "No Ads", "No Account"].map((tag) => (
                  <span key={tag} className="px-2.5 py-1 text-xs text-gray-500 bg-gray-100 rounded-lg">{tag}</span>
                ))}
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <a
                  href="https://play.google.com/store/apps/details?id=com.gpslocationcamera"
                  data-track-product="gps-camera"
                  data-track-link="google_play"
                  data-track-location="homepage"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:-translate-y-0.5 transition-transform inline-flex"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                    alt="Get it on Google Play"
                    className="h-16 -my-2.5 w-auto"
                  />
                </a>
                <a
                  href="/products/gps-camera"
                  data-track-product="gps-camera"
                  data-track-link="product_page"
                  data-track-location="homepage"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700 hover:underline transition-all"
                >
                  Know more
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="p-6 lg:p-10 flex items-center">
              <div className="w-full grid grid-cols-2 gap-3">
                {[
                  { t: "Coordinates", d: "Decimal or DMS latitude/longitude" },
                  { t: "Street Address", d: "Optional reverse-geocoded address" },
                  { t: "Date & Time", d: "In your preferred format" },
                  { t: "Altitude & Compass", d: "Plus accuracy and speed" },
                  { t: "Verified Capture", d: "SHA-256 fingerprint per photo" },
                  { t: "Private by Design", d: "No account, ads or analytics" },
                ].map((f) => (
                  <div key={f.t} className="rounded-xl bg-white border border-gray-100 p-4">
                    <p className="text-sm font-semibold text-gray-900">{f.t}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{f.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Freenoo — LIVE */}
        <div className="animate-on-scroll delay-100 card-hover group relative rounded-2xl overflow-hidden border border-orange-200 bg-gradient-to-br from-orange-50 to-white mb-6 shadow-sm hover:shadow-md transition-all">
          <div className="relative z-10 grid lg:grid-cols-2 gap-0">
            <div className="p-8 lg:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-orange-100 border border-orange-200 flex items-center justify-center">
                  <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <span className="px-2.5 py-1 text-xs font-semibold bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-full">
                  ● LIVE
                </span>
              </div>
              <h3 className="font-display text-3xl font-bold text-gray-900 mb-2">Freenoo</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-5 max-w-sm">
                25+ professional PDF tools — completely free. Convert, edit, compress, merge, and e-sign PDFs without registration, watermarks, or usage limits.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {["PDF Merge", "PDF Compress", "E-Sign", "Convert", "No Sign-up", "Free Forever"].map((tag) => (
                  <span key={tag} className="px-2.5 py-1 text-xs text-gray-500 bg-gray-100 rounded-lg">{tag}</span>
                ))}
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <a
                  href="https://freenoo.com"
                  data-track-product="freenoo"
                  data-track-link="website"
                  data-track-location="homepage"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl transition-all shadow-md shadow-orange-200 hover:shadow-orange-300 hover:-translate-y-0.5 w-fit"
                >
                  Open Freenoo
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
                {/* Indus Appstore badge hidden: listing https://indusapp.store/w4qowwp6 returns 410 Gone (checked 2026-12-05). */}
                <a
                  href="https://play.google.com/store/apps/details?id=com.freenoo.app&pcampaignid=web_share"
                  data-track-product="freenoo"
                  data-track-link="google_play"
                  data-track-location="homepage"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:-translate-y-0.5 transition-transform inline-flex"
                >
                  <img
                    src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                    alt="Get it on Google Play"
                    className="h-16 -my-2.5 w-auto"
                  />
                </a>
                <a
                  href="/products/freenoo"
                  data-track-product="freenoo"
                  data-track-link="product_page"
                  data-track-location="homepage"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-500 hover:text-orange-600 hover:underline transition-all"
                >
                  Know more
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="p-6 lg:p-8 flex items-center">
              <div className="w-full">
                <BrowserFrame src="/images/freenoo-screenshot.png" alt="Freenoo PDF tools" url="freenoo.com" />
              </div>
            </div>
          </div>
        </div>

        {/* Prajna AI — OPEN SOURCE */}
        <div className="animate-on-scroll delay-100 card-hover group relative rounded-2xl overflow-hidden border border-indigo-200 bg-gradient-to-br from-indigo-50 to-white mb-6 shadow-sm hover:shadow-md transition-all">
          <div className="relative z-10 grid lg:grid-cols-2 gap-0">
            <div className="p-8 lg:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 border border-indigo-200 flex items-center justify-center">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
                  </svg>
                </div>
                <span className="px-2.5 py-1 text-xs font-semibold bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-full">
                  ● OPEN SOURCE
                </span>
              </div>
              <h3 className="font-display text-3xl font-bold text-gray-900 mb-2">Prajna AI</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-5 max-w-md">
                Our own 124M-parameter language model, trained from scratch in PyTorch and fine-tuned into an English + Hinglish chat assistant — on free Kaggle GPUs, for $0. Try it right in your browser.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {["PyTorch", "LLaMA Architecture", "Trained From Scratch", "Hinglish", "Open Source"].map((tag) => (
                  <span key={tag} className="px-2.5 py-1 text-xs text-gray-500 bg-gray-100 rounded-lg">{tag}</span>
                ))}
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <a
                  href="https://huggingface.co/spaces/somdevsheel/prajna-ai-124m-chat-demo"
                  data-track-product="prajna-ai"
                  data-track-link="demo"
                  data-track-location="homepage"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-all shadow-md hover:-translate-y-0.5 w-fit"
                >
                  Try the Demo
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
                <a
                  href="/products/prajna-ai"
                  data-track-product="prajna-ai"
                  data-track-link="product_page"
                  data-track-location="homepage"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 hover:underline transition-all"
                >
                  Know more
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="p-6 lg:p-10 flex items-center">
              <div className="w-full grid grid-cols-2 gap-3">
                {[
                  { v: "124M", l: "Parameters" },
                  { v: "1.92B", l: "Training tokens" },
                  { v: "4K", l: "Context length" },
                  { v: "$0", l: "Compute cost" },
                ].map((st) => (
                  <div key={st.l} className="rounded-xl bg-white border border-indigo-100 p-5 text-center">
                    <p className="font-display text-3xl font-bold text-indigo-600">{st.v}</p>
                    <p className="text-xs text-gray-500 mt-1">{st.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="animate-on-scroll mb-6 flex flex-col sm:flex-row sm:items-center gap-5 rounded-2xl border border-pink-200 bg-gradient-to-r from-pink-50 to-white p-7 shadow-sm">
          <Image src="/icons/pearl-drift.png" alt="Pearl Drift jellyfish" width={88} height={88} className="rounded-2xl" />
          <div className="flex-1">
            <span className="text-xs font-semibold text-pink-700">ANDROID · LIVE</span>
            <h3 className="font-display text-2xl font-bold text-gray-900">Pearl Drift</h3>
            <p className="mt-1 text-sm text-gray-600">Collect pearls, unlock jellyfish and take on daily challenges.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-semibold text-pink-700">
            <a href={pearlDrift.links.playStore} target="_blank" rel="noopener noreferrer" data-track-product="pearl-drift" data-track-link="google_play" data-track-location="homepage" className="hover:underline">Get it on Google Play</a>
            <a href="/products/pearl-drift" className="hover:underline">Know more</a>
            <a href="/products/pearl-drift/privacy-policy" className="hover:underline">Privacy Policy</a>
          </div>
        </div>

        {/* Instachat + coming soon row */}
        <div className="grid lg:grid-cols-5 gap-6 mb-6">
          {/* Instachat */}
          <div className="animate-on-scroll delay-200 lg:col-span-3 card-hover group relative rounded-2xl overflow-hidden border border-pink-200 bg-gradient-to-br from-pink-50 via-purple-50/30 to-white shadow-sm hover:shadow-md transition-all">
            <div className="relative z-10 p-7">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-pink-100 border border-pink-200 flex items-center justify-center">
                    <svg className="w-6 h-6 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-gray-900">Instachat</h3>
                    <p className="text-pink-400 text-[10px] font-mono tracking-wide">by Arutech</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 text-xs font-semibold bg-pink-100 text-pink-600 border border-pink-200 rounded-full flex-shrink-0 whitespace-nowrap">
                  ● IN DEVELOPMENT
                </span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                A native Android social media app — real-time chat, short-form reels, photo posts, stories, and more. A full Instagram-like experience built from scratch.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
                {[
                  { icon: "💬", label: "Real-time Chat" },
                  { icon: "🎬", label: "Reels" },
                  { icon: "🖼️", label: "Posts & Feed" },
                  { icon: "⭕", label: "Stories" },
                ].map((f) => (
                  <div key={f.label} className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-gray-100">
                    <span className="text-sm">{f.icon}</span>
                    <span className="text-xs text-gray-600 font-medium">{f.label}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-gray-500 mb-5">
                <span className="px-2.5 py-1 bg-gray-100 rounded-lg">React Native</span>
                <span className="px-2.5 py-1 bg-gray-100 rounded-lg">Node.js</span>
                <span className="px-2.5 py-1 bg-gray-100 rounded-lg">Android</span>
              </div>
              <a
                href="/products/instachat"
                data-track-product="instachat"
                data-track-link="product_page"
                data-track-location="homepage"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-pink-500 hover:text-pink-600 hover:underline transition-all"
              >
                Know more
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right: Moneto + Future AI */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="animate-on-scroll delay-300 card-hover flex-1 relative rounded-2xl p-6 bg-white border border-violet-200 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-violet-100 border border-violet-200 flex items-center justify-center">
                  <svg className="w-5 h-5 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <span className="px-2 py-1 text-[10px] font-semibold bg-violet-100 text-violet-600 border border-violet-200 rounded-full">COMING SOON</span>
              </div>
              <h3 className="font-display text-xl font-bold text-gray-900 mb-1.5">Moneto AI Terminal</h3>
              <p className="text-gray-500 text-xs leading-relaxed mb-4">
                AI-native financial intelligence platform for individuals and teams who need clarity in complex financial data.
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {["Financial AI", "Terminal UI", "Intelligence"].map((tag) => (
                  <span key={tag} className="px-2 py-1 text-[10px] text-gray-500 bg-gray-100 rounded-lg">{tag}</span>
                ))}
              </div>
              <a
                href="/products/moneto"
                data-track-product="moneto"
                data-track-link="product_page"
                data-track-location="homepage"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-500 hover:text-violet-600 hover:underline transition-all"
              >
                Know more
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            <div className="animate-on-scroll delay-400 card-hover flex-1 relative rounded-2xl p-6 bg-gray-50 border border-gray-200 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-orange-100 border border-orange-200 flex items-center justify-center">
                  <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="px-2 py-1 text-[10px] font-semibold bg-gray-200 text-gray-500 border border-gray-300 rounded-full">IN DEVELOPMENT</span>
              </div>
              <h3 className="font-display text-xl font-bold text-gray-700 mb-1.5">Future AI Platform</h3>
              <p className="text-gray-400 text-xs leading-relaxed mb-4">
                A platform that rethinks how teams interact with AI infrastructure. Details shared when the time is right.
              </p>
              <a
                href="/products"
                data-track-product="all"
                data-track-link="products_list"
                data-track-location="homepage"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-500 hover:text-orange-600 hover:underline transition-all"
              >
                Know more
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
