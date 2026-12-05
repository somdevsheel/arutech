import JsonLd from "@/components/JsonLd";

// Shown on the homepage. The FAQPage structured data is generated from the same list,
// so what Google reads always matches what visitors see.
const faqs: { q: string; a: string }[] = [
  {
    q: "What services does Arutech Consultancy offer?",
    a: "Arutech offers AI & machine learning solutions, cloud deployment, website development, Android and iOS mobile app development, business automation, business analytics, and digital marketing including SEO, Google Ads and social media marketing.",
  },
  {
    q: "What products has Arutech built?",
    a: "Arutech built GPS Camera (an Android app that stamps photos with GPS location, date and time), Freenoo (free PDF tools at freenoo.com), Prajna AI (an open-source 124M-parameter English + Hinglish language model trained from scratch), Instachat (an Android social app, in development) and Moneto AI Terminal (coming soon).",
  },
  {
    q: "Where is Arutech Consultancy based?",
    a: "Arutech Consultancy Services LLP is based in India and works with clients remotely.",
  },
  {
    q: "Can I get a free analysis before starting a project?",
    a: "Yes. Use the Get Free Analysis form on this page and the team will review your business and suggest the right next steps at no cost.",
  },
  {
    q: "How can I contact Arutech Consultancy?",
    a: "Use the contact form on this page or email hello@arutechconsultancy.com.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Faq() {
  return (
    <section id="faq" className="py-14 lg:py-20 px-6 bg-white">
      <JsonLd data={faqSchema} />
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 border border-orange-200 mb-5">
            <span className="text-xs font-mono text-orange-700 tracking-widest font-semibold uppercase">FAQ</span>
          </div>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm open:border-orange-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900">
                {f.q}
                <svg className="w-5 h-5 flex-shrink-0 text-orange-500 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="mt-3 text-gray-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
