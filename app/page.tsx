import Layout from "@/components/layout/Layout";
import SectionHeading from "@/components/ui/SectionHeading";

const heroItems = [
  {
    title: "Usinage de précision",
    description: "Solutions haute technologie pour pièces industrielles et mécaniques.",
  },
  {
    title: "Qualité certifiée",
    description: "Contrôles et traçabilité à chaque étape de production.",
  },
  {
    title: "Réactivité industrielle",
    description: "Réponses rapides pour petites et moyennes séries.",
  },
];

export default function HomePage() {
  return (
    <Layout>
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="mb-4 inline-flex rounded-full bg-blue-500 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-white">
                Industrie & performance
              </p>
              <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
                Pièces industrielles sur mesure, fiabilité maximale.
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
                Geotech Industries conçoit et réalise vos pièces de haute précision pour l'industrie, avec un suivi qualité rigoureux et des délais respectés.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-4 text-base font-semibold text-white transition hover:bg-blue-700"
                >
                  Nos services
                </a>
                <a
                  href="tel:+33389431310"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/10 px-8 py-4 text-base font-semibold text-white transition hover:bg-white/20"
                >
                  Contactez-nous
                </a>
              </div>
            </div>

            <div className="rounded-4xl bg-slate-900 p-10 shadow-2xl shadow-slate-950/40">
              <div className="space-y-8">
                {heroItems.map((item) => (
                  <div key={item.title} className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
                    <h2 className="text-2xl font-semibold text-white">{item.title}</h2>
                    <p className="mt-3 text-slate-300">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Services" description="Ce que nous proposons" />
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Fraisage",
                description: "Matières techniques usinées avec précision pour pièces fonctionnelles.",
              },
              {
                title: "Tournage",
                description: "Composants barres et pièces cylindriques avec finition maîtrisée.",
              },
              {
                title: "Assemblage",
                description: "Solutions d'assemblage et de montage pour lots de production.",
              },
            ].map((service) => (
              <article key={service.title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
                <p className="mt-4 text-slate-600">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
