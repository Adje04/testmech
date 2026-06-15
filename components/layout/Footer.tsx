import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl space-y-10 px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-white">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-sm font-bold">
                G
              </div>
              <span className="font-semibold">Geotech Industries</span>
            </div>
            <p className="text-sm leading-6 text-slate-400">
              Sous-traitance de pièces industrielles et mécaniques en petites et moyennes séries depuis 2004.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">
              Services
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <a href="#services" className="transition hover:text-white">
                  Fraisage
                </a>
              </li>
              <li>
                <a href="#services" className="transition hover:text-white">
                  Tournage
                </a>
              </li>
              <li>
                <a href="#services" className="transition hover:text-white">
                  Assemblage
                </a>
              </li>
              <li>
                <a href="#services" className="transition hover:text-white">
                  Tôlerie
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">
              Entreprise
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/about" className="transition hover:text-white">
                  À propos
                </Link>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-white">
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/geotech-industries/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">
              Contact
            </h3>
            <div className="text-sm text-slate-300">
              <p>
                <strong className="text-white">Téléphone:</strong>
                <br />
                <a href="tel:+33389431310" className="transition hover:text-white">
                  03.89.43.13.10
                </a>
              </p>
              <p className="mt-4">
                <strong className="text-white">Localisation:</strong>
                <br />
                Ensisheim, Haut-Rhin
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-sm text-slate-500">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Geotech Industries. Tous droits réservés.</p>
            <p>Depuis 2004 • Ensisheim, France</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
