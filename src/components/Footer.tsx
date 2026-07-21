import React from 'react';
import { Mail, Github, Linkedin, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-700/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-semibold text-slate-200 mb-4">
              Mon Espace Académique
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Un lieu de partage et d'exploration dédié aux mathématiques, à la
              physique et à l'ingénierie. Découvrez mes projets, mes outils et
              mes contenus pédagogiques.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-slate-200 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/mathematics"
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  Mathématiques
                </a>
              </li>
              <li>
                <a
                  href="/physics"
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  Physique
                </a>
              </li>
              <li>
                <a
                  href="/engineering"
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  Ingénierie
                </a>
              </li>
              <li>
                <a
                  href="/tools"
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  Outils
                </a>
              </li>
              <li>
                <a
                  href="/stories"
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  Histoires
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-slate-200 mb-4">
              Contact
            </h3>
            <div className="flex space-x-4">
              <a
                href="mailto:contact@example.com"
                className="text-slate-400 hover:text-cyan-400 transition-colors"
              >
                <Mail size={20} />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-cyan-400 transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-cyan-400 transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/*<div className="border-t border-slate-700/50 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">
            © 2025 Mon Espace Académique. Tous droits réservés.
          </p>
          <p className="text-slate-400 text-sm flex items-center mt-2 sm:mt-0">
            Créé avec <Heart size={16} className="mx-1 text-red-400" /> pour
            l'apprentissage
          </p>
  </div>*/}
      </div>
    </footer>
  );
};

export default Footer;
