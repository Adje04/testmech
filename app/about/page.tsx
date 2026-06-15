import { Metadata } from 'next';
import { CheckCircle, Award, Zap, Users } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
   title: 'A propos - Geotech Industries',
};




export default function About() {
  const capabilities = [
    {
      icon: Zap,
      title: "Usinage Haute Précision",
      description:
        "Machines CNC dernier cri pour une précision micrométrique sur tous les types de matériaux",
    },
    {
      icon: Award,
      title: "Controle Qualité Rigoureux",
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

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-neutral-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">À Propos de Geotech</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Depuis 2004, nous sommes le partenaire de confiance des entreprises
            qui recherchent une sous-traitance de qualité pour leurs pièces
            industrielles et mécaniques.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-neutral-900 mb-6">
                Qui Sommes-Nous ?
              </h2>
              <p className="text-lg text-neutral-700 mb-4 leading-relaxed">
                Geotech Industries est une entreprise spécialisée dans la
                sous-traitance de pièces industrielles et mécaniques en petites
                et moyennes séries. Basée à Ensisheim dans le Haut-Rhin depuis
                2012, nous servons des clients du secteur médical, automobile,
                aéronautique et agroalimentaire.
              </p>
              <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                Notre expertise couvre un large spectre d'activités : fraisage,
                tournage, décolletage, rectification, montage, assemblage,
                mécano-soudure et tôlerie. Nous travaillons avec tous types de
                matériaux : acier, alliages spécialisés et matières plastiques.
              </p>

              <div className="space-y-4">
                {[
                  "Production en France et exports internationaux",
                  "Équipe expérimentée et réactive",
                  "Délais de livraison respectés",
                  "Solutions d'urgence disponibles",
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0 mt-1" />
                    <span className="text-neutral-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-100 to-blue-200/100 rounded-xl p-8 border border-blue-200">
              <h3 className="text-2xl font-bold text-neutral-900 mb-6">
                Chiffres Clés
              </h3>
              <div className="space-y-6">
                <div>
                  <p className="text-4xl font-bold text-blue-600 mb-2">18+</p>
                  <p className="text-neutral-700">
                    Années d'expérience dans l'industrie
                  </p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-blue-600 mb-2">2004</p>
                  <p className="text-neutral-700">Année de création</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-blue-600 mb-2">France</p>
                  <p className="text-neutral-700">
                    Couverture nationale et internationale
                  </p>
                </div>
                <div className="pt-4 border-t border-blue-200">
                  <p className="text-2xl font-bold text-blue-600">
                    Satisfaction 100%
                  </p>
                  <p className="text-neutral-700">
                    Engagement envers la qualité et le service
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">
              Nos Capacités
            </h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              Équipements et expertise pour répondre à tous vos besoins en
              usinage de précision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-8 border border-neutral-200 hover:shadow-lg transition-shadow"
                >
                  <Icon className="w-12 h-12 text-blue-600 mb-4" />
                  <h3 className="text-xl font-bold text-neutral-900 mb-3">
                    {capability.title}
                  </h3>
                  <p className="text-neutral-700">{capability.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Equipment Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-neutral-900 mb-12 text-center">
            Notre Équipement
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
            ].map((section, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-100 to-neutral-50 rounded-xl p-8 border border-neutral-200"
              >
                <h3 className="text-xl font-bold text-neutral-900 mb-4">
                  {section.category}
                </h3>
                <ul className="space-y-3">
                  {section.items.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="flex items-start text-neutral-700"
                    >
                      <span className="text-blue-600 mr-3 font-bold">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Sectors Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">
              Secteurs d'Activité & Expertise
            </h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              Nous servons des clients dans les domaines les plus exigeants de
              l'industrie
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Customer Sectors */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-neutral-900 mb-6">
                Secteurs Servis
              </h3>
              <div className="space-y-4">
                {[
                  {
                    title: "Aéronautique & Spatial",
                    description:
                      "Pièces de liaison et de résistance pour industries aéronautiques",
                  },
                  {
                    title: "Automobile",
                    description:
                      "Composants de précision pour équipementiers automobiles",
                  },
                  {
                    title: "Médical",
                    description:
                      "Pièces haute précision pour dispositifs et équipements médicaux",
                  },
                  {
                    title: "Agroalimentaire",
                    description:
                      "Composants pour machines de traitement et de conditionnement",
                  },
                ].map((sector, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg p-6 border border-neutral-200 hover:shadow-md transition-shadow"
                  >
                    <h4 className="font-bold text-neutral-900 mb-2">
                      {sector.title}
                    </h4>
                    <p className="text-neutral-600 text-sm">
                      {sector.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Materials & International */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-6">
                  Matières Travaillées
                </h3>
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg p-8 border border-blue-200">
                  <ul className="space-y-3">
                    {[
                      "Acier et aciers spéciaux",
                      "Alliages légers et précieux",
                      "Matières plastiques",
                      "Bois et composites",
                      "Autres matériaux sur demande",
                    ].map((material, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-blue-600 mr-3 font-bold">✓</span>
                        <span className="text-neutral-700">{material}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-6">
                  Couverture Internationale
                </h3>
                <div className="bg-gradient-to-br from-neutral-100 to-neutral-50 rounded-lg p-8 border border-neutral-300">
                  <div className="mb-6">
                    <p className="font-semibold text-neutral-900 mb-3">
                      Livraison
                    </p>
                    <p className="text-neutral-700">
                      France métropolitaine et international (export)
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900 mb-3">
                      Langues
                    </p>
                    <div className="space-y-2">
                      <p className="text-neutral-700">🇫🇷 Français</p>
                      <p className="text-neutral-700">🇩🇪 Allemand</p>
                      <p className="text-neutral-700">🇬🇧 Anglais</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Notre Engagement Qualité
              </h2>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                La qualité est au cœur de notre activité. Nous procédons à des
                contrôles systématiques à chaque étape de la fabrication :
              </p>

              <div className="space-y-4 ">
                {[
                  "Contrôles lors de la fabrication",
                  "Salle de contrôle équipée avec matériel de pointe",
                  "Contrôle qualité après chaque réalisation",
                  "Contrôle final avant expédition",
                  "Respect strict des normes et standards",
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="w-6 h-6 mr-3 flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-100 text-blue-900 bg-opacity-10 rounded-xl p-8 border border-white border-opacity-20 backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-6">Salle de Contrôle</h3>
              <div className="space-y-4">
                {[
                  "Machine à mesurer tridimensionnelle avec PC",
                  "Colonne de mesure automatisée",
                  "Bancs de préréglage x2",
                  "Outillage de mesure divers",
                  "Traçabilité complète des mesures",
                ].map((item, index) => (
                  <div
                    key={index}
                    className=" bg-opacity-5  p-4  border-opacity-10"
                  >
                    <p className="font-semibold">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-neutral-900 mb-12 text-center">
            Notre Histoire
          </h2>

          <div className="space-y-8">
            {timeline.map((item, index) => (
              <div
                key={index}
                className="relative pl-8 border-l-4 border-blue-600 pb-8"
              >
                <div className="absolute -left-3 top-0 w-6 h-6 bg-blue-600 rounded-full border-4 border-white"></div>
                <div className="pt-2">
                  <p className="text-2xl font-bold text-blue-600 mb-2">
                    {item.year}
                  </p>
                  <p className="text-lg text-neutral-700">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Prêt à Travailler Avec Nous ?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Contactez-nous pour discuter de vos besoins en pièces industrielles
            et découvrez comment nous pouvons vous aider.
          </p>
          <a
            href="tel:+33389431310"
            className="inline-block px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-colors text-lg"
          >
            Contactez-nous : 03.89.43.13.10
          </a>
        </div>
      </section>
    </div>
  );
}
