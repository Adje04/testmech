import ContactForm from "@/components/ContactForm";
import {
  Zap,
  Wrench,
  Package,
  CheckCircle,
  PhoneIcon,
  Mail,
  MapPin,
  ArrowRight,
} from "lucide-react";

export default function HomePage() {
  const services = [
    {
      icon: Wrench,
      title: "Fraisage",
      description:
        "Usinage de précision sur centres d'usinage à commandes numériques",
    },
    {
      icon: Zap,
      title: "Tournage",
      description:
        "Tours à commandes numériques pour pièces cylindriques et complexes",
    },
    {
      icon: Package,
      title: "Décolletage",
      description: "Découpe et façonnage de matériaux variés en séries",
    },
    {
      icon: Wrench,
      title: "Rectification",
      description: "Finition de précision et surfaçage des pièces",
    },
    {
      icon: Zap,
      title: "Montage & Assemblage",
      description: "Assemblage complet et préparation à l'expédition",
    },
    {
      icon: Package,
      title: "Mécano-soudure",
      description: "Soudage et assemblage de structures métalliques",
    },
  ];

  const specialties = [
    {
      title: "Expertise Reconnue",
      items: [
        "18 ans d'expérience dans la sous-traitance",
        "Secteurs médicaux, automobile, aéronautique",
        "Matériaux: acier, alliage, plastique",
      ],
    },
    {
      title: "Qualité Garantie",
      items: [
        "Contrôles systématiques lors de la fabrication",
        "Salle de contrôle équipée (3D, colonnes de mesure)",
        "Normes de qualité strictes avant expédition",
      ],
    },
    {
      title: "Production Flexible",
      items: [
        "Petites et moyennes séries",
        "Délais respectés",
        "Solutions d'urgence et de dépannage",
      ],
    },
  ];

  const benefits = [
    "Pièces de qualité supérieure",
    "Respect des délais garantis",
    "Solutions économiques avantageuses",
    "Assistance technique personnalisée",
  ];

  return (
    <main className="flex-1 antialiased">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-neutral-900 pt-20 pb-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Pièces Industrielles de Précision
              </h1>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Depuis 2004, Geotech Industries fabrique des pièces
                industrielles et mécaniques en petites et moyennes séries avec
                une qualité irréprochable et des délais maîtrisés.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-8 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Demander un devis
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
                <a
                  href="/about"
                  className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-900 font-semibold rounded-lg hover:bg-transparent hover:border-2 hover:border-white hover:text-white transition-colors"
                >
                  En savoir plus
                </a>
              </div>

              <div className="mt-12 grid grid-cols-2 gap-6">
                <div>
                  <p className="text-4xl font-bold text-white">18+</p>
                  <p className="text-blue-100">ans d'expérience</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-white">3</p>
                  <p className="text-blue-100">secteurs majeurs</p>
                </div>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="relative">

                <img src="/hero-meca.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-neutral-900 mb-4">
              Nos Services
            </h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              Une gamme complète de services d'usinage et de fabrication pour
              répondre à tous vos besoins en pièces industrielles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-white border border-neutral-200 rounded-xl p-8 hover:shadow-lg hover:border-blue-200 transition-all duration-300"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 rounded-bl-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <Icon className="w-12 h-12 text-blue-600 mb-4 relative z-10" />
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-neutral-600">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Specialties Section */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-neutral-900 mb-4">
              Nos Spécialités
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Une gamme complète de services d'usinage et de fabrication pour
              répondre à tous vos besoins en pièces industrielles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Core Services */}
            <div className="bg-white rounded-xl p-8 border border-neutral-200 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">
                  1
                </div>
                Services Principaux
              </h3>
              <ul className="space-y-2">
                {[
                  "Fraisage",
                  "Tournage 3 axes",
                  "Décolletage",
                  "Rectification",
                  "Polissage manuel",
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-neutral-700 text-sm">

                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tooling & Injection */}
            <div className="bg-white rounded-xl p-8 border border-neutral-200 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">
                  2
                </div>
                Outillages
              </h3>
              <ul className="space-y-2">
                {[
                  "Réalisation d'outillages d'injection",
                  "Réalisation d'outillages de découpe",
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-neutral-700 text-sm">

                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Assembly & Welding */}
            <div className="bg-white rounded-xl p-8 border border-neutral-200 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">
                  3
                </div>
                Montage & Assemblage
              </h3>
              <ul className="space-y-2">
                {[
                  "Montage de précision",
                  "Assemblage complet",
                  "Mécano-soudure (bâtis...)",
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-neutral-700 text-sm">

                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Sheetmetal & Fabrication */}
            <div className="bg-white rounded-xl p-8 border border-neutral-200 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">
                  4
                </div>
                Tôlerie & Chaudronnerie
              </h3>
              <ul className="space-y-2">
                {[
                  "Tôlerie de précision",
                  "Chaudronnerie",
                  "Fabrication de structures",
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-neutral-700 text-sm">

                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Logistics & Management */}
            <div className="bg-white rounded-xl p-8 border border-neutral-200 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">
                  5
                </div>
                Gestion & Logistique
              </h3>
              <ul className="space-y-2">
                {[
                  "Gestion de matières",
                  "Gestion de stocks",
                  "Gestion produits récurrents",
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-neutral-700 text-sm">

                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Expertise Overview */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl p-8 shadow-md">
              <h3 className="text-lg font-bold mb-4 flex items-center">
                <div className="w-8 h-8 bg-white text-blue-600 rounded-lg flex items-center justify-center mr-3 text-sm font-bold">
                  ✓
                </div>
                Vue d'Ensemble
              </h3>
              <p className="text-blue-100 text-sm mb-4">
                Pièces industrielles techniques en petites et moyennes séries
              </p>
              <ul className="space-y-2">
                {[
                  "Conception et réalisation",
                  "Mécanique de précision",
                  "Traitement complet",
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-sm">
                    <span className="mr-3 font-bold">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Key Offering */}
          <div className="mt-16 bg-white border-2 border-blue-600 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-neutral-900 mb-4">
              Notre Cœur de Métier
            </h3>
            <p className="text-lg text-neutral-700 mb-6">
              <strong>Pièces industrielles techniques en petites et moyennes séries</strong> en conception et réalisation
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="font-semibold text-neutral-900 mb-3">Matériaux</p>
                <p className="text-neutral-700 text-sm">
                  Acier, alliages spécialisés, matières plastiques et composites
                </p>
              </div>
              <div>
                <p className="font-semibold text-neutral-900 mb-3">Précision</p>
                <p className="text-neutral-700 text-sm">
                  Mécanique de précision : tournage 3 axes et usinage haute précision
                </p>
              </div>
              <div>
                <p className="font-semibold text-neutral-900 mb-3">Capacités</p>
                <p className="text-neutral-700 text-sm">
                  Conception, réalisation, contrôle et livraison complète
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-neutral-900 mb-8">
                Pourquoi Choisir Geotech Industries ?
              </h2>

              <div className="space-y-6">
                {specialties.map((specialty, index) => (
                  <div key={index}>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3 flex items-center">
                      <CheckCircle className="w-6 h-6 text-blue-600 mr-3" />
                      {specialty.title}
                    </h3>
                    <ul className="space-y-2 ml-9">
                      {specialty.items.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="text-neutral-600 flex items-start"
                        >
                          <span className="text-blue-600 mr-3 mt-1">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-blue-600 text-white rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-4">
                  Notre Engagement Qualité
                </h3>
                <p className="mb-6 leading-relaxed">
                  La qualité de notre travail est un souci permanent. Toutes nos
                  réalisations sont systématiquement contrôlées tout au long de
                  leur processus de fabrication.
                </p>
                <div className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border-2 border-neutral-200 rounded-xl p-8">
                <h3 className="text-xl font-bold text-neutral-900 mb-4">
                  Équipements Modernes
                </h3>
                <ul className="space-y-3 text-neutral-600">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-3 mt-1">◆</span>
                    <span>Tours & centres d'usinage CNC</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-3 mt-1">◆</span>
                    <span>Décolleteuses numériques</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-3 mt-1">◆</span>
                    <span>Machine à mesurer 3D</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-3 mt-1">◆</span>
                    <span>Rectifieuses de précision</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-neutral-900 mb-4">
              Nous Contacter
            </h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              Prêts à répondre à vos besoins en pièces industrielles ?
              Contactez-nous dès aujourd'hui pour un devis personnalisé.
            </p>
          </div>

          {/* Company Image */}
          <div className="mb-16 rounded-xl overflow-hidden shadow-lg">
            <img
              src="/devanture-geotech.png"
              alt="Usine Geotech Industries - Ensisheim"
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="flex flex-col lg:flex-row gap-6 mb-16 items-center justify-center">

            {/* Bloc Urgence (taille contenu uniquement) */}
            <div className="lg:w-auto lg:max-w-sm border-2 border-blue-600 rounded-xl p-8 hover:shadow-lg transition-shadow flex flex-col">

              <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-600 text-white rounded-lg mb-4">
                <Zap className="w-7 h-7" />
              </div>

              <h3 className="text-xl font-bold text-neutral-900 mb-3">
                Solution d'Urgence
              </h3>

              <p className="text-neutral-700 mb-6">
                Besoin d'une réponse rapide ? Geotech Industries gère les demandes de dépannage et d'urgence avec des délais courts.
              </p>

              <a
                href="tel:+33389431310"
                className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
              >
                Appelez maintenant
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </div>

            {/* Formulaire (prend le reste de la place) */}
            <div className="flex-1 bg-gradient-to-br from-neutral-50 to-blue-100/25 rounded-xl p-8 border-2 border-neutral-200">

            

              <div className="flex justify-center">
                <div className="w-full max-w-2xl">
                  <ContactForm />
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-blue-900 to-neutral-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-blue-400 mb-2">2004</p>
              <p className="text-blue-100">Année de création</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-400 mb-2">18+</p>
              <p className="text-blue-100">Ans d'expérience</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-400 mb-2">3</p>
              <p className="text-blue-100">Secteurs majeurs</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-400 mb-2">∞</p>
              <p className="text-blue-100">Possibilités</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
