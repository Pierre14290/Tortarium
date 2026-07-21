import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import { PdfViewer } from '../../../components/CourseSection';

const FicheNewton: React.FC = () => {
  return (
    <div className="min-h-screen cosmic-bg">
      {/* Header */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-700/50">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/domaine/analyse" // adapte selon ta structure
            className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Retour "Analyse"
          </Link>

          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-50 mb-4">
              Formulaire de dérivées
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"></p>
          </div>
        </div>
      </section>

      {/* Contenu principal */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section className="glass-card p-6">
          <h2 className="text-2xl font-bold text-slate-50 mb-4 flex items-center">
            <FileText size={24} className="mr-3 text-green-400" />
            Fiche complète
          </h2>

          <p className="text-slate-300 mb-6">
            Consultez ci-dessous la fiche en entier.
          </p>

          <PdfViewer
            url="https://cdn.jsdelivr.net/gh/Pierre14290/Fiches_Site/Formulaire_De_D%C3%A9riv%C3%A9es.pdf"
            title="Formulaire de dérivées"
            orientation="portrait"
          />
        </section>
      </div>
    </div>
  );
};

export default FicheNewton;
