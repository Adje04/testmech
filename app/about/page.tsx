import Layout from "@/components/layout/Layout";
import { CheckCircle, Award, Zap, Users } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const capabilities = [
  {
    icon: Zap,
    title: "Usinage Haute Précision",
    description:
      "Machines CNC dernier cri pour une précision micrométrique sur tous les types de matériaux",
  },
  {
    icon: Award,
    title: "Contrôle Qualité Rigoureux",
    description:
      "Salle de contrôle équipée avec machine à mesurer 3D et bancs de préréglage",
  },
  {
    icon: Users,
    title: "Expertise Complète",
    description:
      "Équipe qualifiée capable de gérer tous les aspects de la production",
  },
  {
    icon: CheckCircle,
    title: "Production Flexible",
    description:
      "Adaptation rapide pour petites et moyennes séries en délais courts",
  },
];

const timeline = [
  { year: "2004", event: "Création de Geotech Industries" },
  {
    year: "2012",
    event: "Installation dans la zone La Passerelle à Ensisheim",
  },
  {
    year: "Aujourd'hui",
    event: "Leader reconnu de la sous-traitance industrielle en région Alsace",
  },
];

export default function AboutPage() {
  return (
    <Layout>
      <section className="bg-linear-to-br from-blue-900 via-blue-800 to-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">À Propos de Geotech</h1>
          <p className="mt-6 max-w-3xl text-xl leading-8 text-blue-100">
            Depuis 2004, nous sommes le partenaire de confiance des entreprises qui recherchent une sous-traitance de qualité pour leurs pièces industrielles et mécaniques.
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900">Qui Sommes-Nous ?</h2>
              <p className="mt-6 text-lg leading-8 text-slate-700">
                Geotech Industries est une entreprise spécialisée dans la sous-traitance de pièces industrielles et mécaniques en petites et moyennes séries. Basée à Ensisheim dans le Haut-Rhin depuis 2012, nous servons des clients du secteur médical, automobile, aéronautique et agroalimentaire.
              </p>
              <p className="mt-6 text-lg leading-8 text-slate-700">
                Notre expertise couvre un large spectre d'activités : fraisage, tournage, décolletage, rectification, montage, assemblage, mécano-soudure et tôlerie. Nous travaillons avec tous types de matériaux : acier, alliages spécialisés et matières plastiques.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  "Production en France et exports internationaux",
                  "Équipe expérimentée et réactive",
                  "Délais de livraison respectés",
                  "Solutions d'urgence disponibles",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle className="mt-1 h-6 w-6 text-blue-600" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-4xl border border-slate-200 bg-blue-50 p-8 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-900">Chiffres Clés</h3>
              <div className="mt-8 space-y-6">
                {[
                  { value: "18+", label: "Années d'expérience dans l'industrie" },
                  { value: "2004", label: "Année de création" },
                  { value: "France", label: "Couverture nationale et internationale" },
                ].map((item) => (
                  <div key={item.value}>
                    <p className="text-4xl font-bold text-blue-600">{item.value}</p>
                    <p className="text-slate-700">{item.label}</p>
                  </div>
                ))}
                <div className="mt-6 rounded-3xl bg-white p-6 text-slate-700 shadow-sm">
                  <p className="text-2xl font-bold text-blue-600">Satisfaction 100%</p>
                  <p className="mt-2">Engagement envers la qualité et le service</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Nos capacités"
            description="Équipements et expertise pour répondre à tous vos besoins en usinage de précision"
          />

          <div className="grid gap-8 md:grid-cols-2">
            {capabilities.map((capability) => {
              const Icon = capability.icon;
              return (
                <article key={capability.title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <Icon className="mb-6 h-12 w-12 text-blue-600" />
                  <h3 className="text-xl font-semibold text-slate-900">{capability.title}</h3>
                  <p className="mt-4 text-slate-600">{capability.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="services" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Notre équipement" description="Machines et process au service de votre production" />
          <div className="grid gap-8 lg:grid-cols-3">
            {[
              {
                category: "Usinage",
                items: [
                  "Tours CNC haute précision",
                  "Centres d'usinage 3 et 5 axes",
                  "Décolleteuses numériques",
                  "Machines traditionnelles",
                ],
              },
              {
                category: "Finition & Contrôle",
                items: [
                  "Rectifieuses de précision",
                  "Postes de polissage manuel",
                  "Machine à mesurer 3D",
                  "Colonne de mesure",
                ],
              },
              {
                category: "Assemblage & Autres",
                items: [
                  "Postes de mécano-soudure",
                  "Équipement de montage",
                  "Machine d'impression plastique",
                  "Gestion de stocks intégrée",
                ],
              },
            ].map((section) => (
              <div key={section.category} className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
                <h3 className="mb-6 text-2xl font-semibold text-slate-900">{section.category}</h3>
                <ul className="space-y-3 text-slate-700">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1 text-blue-600">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Secteurs d'activité"
            description="Nous servons les industries les plus exigeantes"
          />
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              {[
                {
                  title: "Aéronautique & Spatial",
                  description: "Pièces de liaison et de résistance pour industries aéronautiques",
                },
                {
                  title: "Automobile",
                  description: "Composants de précision pour équipementiers automobiles",
                },
                {
                  title: "Médical",
                  description: "Pièces haute précision pour dispositifs et équipements médicaux",
                },
                {
                  title: "Agroalimentaire",
                  description: "Composants pour machines de traitement et de conditionnement",
                },
              ].map((sector) => (
                <div key={sector.title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                  <h4 className="mb-3 text-xl font-semibold text-slate-900">{sector.title}</h4>
                  <p className="text-slate-600">{sector.description}</p>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
                <h4 className="mb-6 text-2xl font-semibold text-slate-900">Matières travaillées</h4>
                <ul className="space-y-3 text-slate-700">
                  {[
                    "Acier et aciers spéciaux",
                    "Alliages légers et précieux",
                    "Matières plastiques",
                    "Bois et composites",
                    "Autres matériaux sur demande",
                  ].map((material) => (
                    <li key={material} className="flex items-start gap-3">
                      <span className="mt-1 text-blue-600">✓</span>
                      <span>{material}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-8">
                <h4 className="mb-6 text-2xl font-semibold text-slate-900">Couverture internationale</h4>
                <div className="space-y-6 text-slate-700">
                  <div>
                    <p className="font-semibold text-slate-900">Livraison</p>
                    <p>France métropolitaine et international (export)</p>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Langues</p>
                    <div className="space-y-2">
                      <p>🇫🇷 Français</p>
                      <p>🇩🇪 Allemand</p>
                      <p>🇬🇧 Anglais</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-blue-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-4xl font-bold">Notre Engagement Qualité</h2>
              <p className="mt-6 leading-8 text-blue-100">
                La qualité est au cœur de notre activité. Nous procédons à des contrôles systématiques à chaque étape de la fabrication.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  "Contrôles lors de la fabrication",
                  "Salle de contrôle équipée avec matériel de pointe",
                  "Contrôle qualité après chaque réalisation",
                  "Contrôle final avant expédition",
                  "Respect strict des normes et standards",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="mt-1 h-6 w-6 text-white" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-4xl border border-white/10 bg-white/10 p-8 backdrop-blur-xl">
              <h3 className="text-2xl font-semibold">Salle de Contrôle</h3>
              <div className="mt-6 space-y-4 text-blue-100">
                {[
                  "Machine à mesurer tridimensionnelle avec PC",
                  "Colonne de mesure automatisée",
                  "Bancs de préréglage x2",
                  "Outillage de mesure divers",
                  "Traçabilité complète des mesures",
                ].map((item) => (
                  <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-900 text-center">Notre Histoire</h2>
          <div className="mt-12 space-y-8">
            {timeline.map((item) => (
              <div key={item.year} className="relative rounded-3xl border-l-4 border-blue-600 bg-white p-8 shadow-sm">
                <span className="absolute -left-3 top-8 inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-sm text-white">•</span>
                <p className="text-2xl font-semibold text-blue-600">{item.year}</p>
                <p className="mt-4 text-slate-700">{item.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-linear-to-r from-blue-600 to-slate-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold">Prêt à travailler avec nous ?</h2>
          <p className="mt-6 max-w-2xl mx-auto text-lg leading-8 text-blue-100">
            Contactez-nous pour discuter de vos besoins en pièces industrielles et découvrez comment nous pouvons vous aider.
          </p>
          <a
            href="tel:+33389431310"
            className="mt-10 inline-flex rounded-full bg-white px-8 py-4 text-lg font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            Contactez-nous : 03.89.43.13.10
          </a>
        </div>
      </section>
    </Layout>
  );
}
