// Single editable landing page. The AgentFlow coder fills the SLOT anchors
// below from the project brief, then the preview-gate verifies the rendered
// DOM contains brief-derived content (not the raw placeholders).
//
// SLOT anchors (fill these from the brief):
//   data-slot="title"        — main headline
//   data-slot="subtitle"     — one-line value proposition
//   data-slot="cta"          — primary call-to-action label
//   data-slot="features"     — 3 feature cards
//
// You may add sections (pricing, FAQ, testimonials, contact) — keep at
// least the hero title + subtitle filled or the preview will not promote.

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="flex min-h-[70vh] flex-col items-center justify-center gap-6 bg-gradient-to-br from-white to-blue-50 px-6 py-24 text-center">
        <h1
          data-slot="title"
          className="max-w-3xl text-5xl font-extrabold tracking-tight sm:text-6xl"
        >
          {"{{SLOT:brief.title}}"}
        </h1>
        <p
          data-slot="subtitle"
          className="max-w-xl text-lg text-gray-600 sm:text-xl"
        >
          {"{{SLOT:brief.subtitle}}"}
        </p>
        <a
          data-slot="cta"
          href="#features"
          className="rounded-full bg-blue-600 px-8 py-3 text-base font-semibold text-white transition hover:bg-blue-700"
        >
          {"{{SLOT:brief.cta}}"}
        </a>
      </section>

      <section
        id="features"
        data-slot="features"
        className="mx-auto grid max-w-5xl gap-6 px-6 py-20 sm:grid-cols-3"
      >
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm"
          >
            <h3 className="text-xl font-semibold">
              {`{{SLOT:brief.feature_${i}_title}}`}
            </h3>
            <p className="mt-3 text-gray-600">
              {`{{SLOT:brief.feature_${i}_text}}`}
            </p>
          </div>
        ))}
      </section>

      <footer className="border-t border-gray-100 px-6 py-10 text-center text-sm text-gray-400">
        Built with AgentFlow
      </footer>
    </main>
  );
}
