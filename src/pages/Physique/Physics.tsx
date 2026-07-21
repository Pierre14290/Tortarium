import React from 'react';
import { Link } from 'react-router-dom';
import {
  Atom,
  Zap,
  Magnet,
  Waves,
  Thermometer,
  Eye,
  ArrowRight,
  BookOpen,
  Calculator,
  FileText,
} from 'lucide-react';

const Physics: React.FC = () => {
  const topics = [
    {
      title: 'Électrostatique',
      description:
        'Charges électriques, champs électriques et potentiel électrique',
      icon: Zap,
      courses: 0,
      exercises: 0,
      fiches: 0,
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/10',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1754030538/%C3%89lectrostatique_aiogbl.jpg',
    },
    {
      title: 'Magnétostatique',
      description: 'Champs magnétiques, forces magnétiques et induction',
      icon: Magnet,
      courses: 0,
      exercises: 0,
      fiches: 0,
      color: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-500/10',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1754030646/Magn%C3%A9tostatique_rvdnwk.png',
    },
    {
      title: 'Mécanique Classique',
      description: 'Cinématique, dynamique et énergétique',
      path: '/domaine/mechanics',
      icon: Atom,
      courses: 1,
      exercises: 0,
      fiches: 0,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1754030707/M%C3%A9canique_Classique_clccwh.jpg',
    },
    {
      title: 'Ondes et Vibrations',
      description: 'Oscillateurs, ondes mécaniques et acoustique',
      icon: Waves,
      courses: 0,
      exercises: 0,
      fiches: 0,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1754030685/Ondes_Et_Vibrations_fgblsy.jpg',
    },
    {
      title: 'Thermodynamique',
      description: 'Chaleur, température et transformations énergétiques',
      icon: Thermometer,
      courses: 0,
      exercises: 0,
      fiches: 0,
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-500/10',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1754030698/Thermodynamique_wvfegd.png',
    },
    {
      title: 'Optique',
      description: 'Optique géométrique, ondulatoire et photonique',
      icon: Eye,
      courses: 0,
      exercises: 0,
      fiches: 0,
      color: 'from-purple-500 to-indigo-500',
      bgColor: 'bg-purple-500/10',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1754030691/Optique_bmkiwc.jpg',
    },
  ];

  return (
    <div className="min-h-screen cosmic-bg">
      {/* Header */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <Atom size={48} className="text-green-400 mr-4 glow-text" />
            <h1 className="text-4xl md:text-6xl font-bold text-slate-50">
              Physique
            </h1>
          </div>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            Découvrez les lois fondamentales qui régissent notre univers. De
            l'électrostatique à la mécanique quantique, chaque domaine est
            organisé pour faciliter votre compréhension progressive des
            phénomènes physiques.
          </p>
        </div>
      </section>

      {/* Topics Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-50 mb-12">
            Domaines de la Physique
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {topics.map((topic, index) => {
              const Icon = topic.icon;
              return (
                <div
                  key={index}
                  className={`glass-card p-6 hover:scale-105 transition-all duration-300 ${topic.bgColor} border-l-4 border-green-400 group cursor-pointer`}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden rounded-lg mb-4">
                    <img
                      src={topic.image}
                      alt={topic.title}
                      className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${topic.color} opacity-0 group-hover:opacity-0 transition-opacity`}
                    ></div>
                    <div className="absolute top-2 left-2">
                      <div
                        className={`p-2 rounded-lg bg-gradient-to-br ${topic.color}`}
                      >
                        <Icon size={20} className="text-white" />
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-50 mb-2">
                    {topic.title}
                  </h3>
                  <p className="text-slate-400 mb-4 text-sm">
                    {topic.description}
                  </p>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-400">
                        {topic.courses}
                      </div>
                      <div className="text-xs text-slate-500">Cours</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-cyan-400">
                        {topic.exercises}
                      </div>
                      <div className="text-xs text-slate-500">Exercices</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-yellow-400">
                        {topic.fiches}
                      </div>
                      <div className="text-xs text-slate-500">Fiches</div>
                    </div>
                  </div>

                  {topic.path ? (
                    <Link
                      to={topic.path}
                      className={`w-full bg-gradient-to-r ${topic.color} text-white py-2 px-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center space-x-2 group`}
                    >
                      <span>Explorer</span>
                      <ArrowRight
                        size={16}
                        className="transform group-hover:translate-x-1 transition-transform"
                      />
                    </Link>
                  ) : (
                    <button
                      className={`w-full bg-gradient-to-r ${topic.color} text-white py-2 px-4 rounded-lg opacity-60 cursor-not-allowed`}
                      disabled
                    >
                      <span>Prochainement</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Access
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-50 mb-12">
            Accès Rapide
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-6 text-center hover:scale-105 transition-all duration-300 bg-blue-500/10 border-l-4 border-blue-400">
              <BookOpen size={32} className="text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-50 mb-2">
                Cours Interactifs
              </h3>
              <p className="text-slate-400 mb-4">
                Théorie avec animations et simulations
              </p>
              <button className="btn-primary">Accéder aux cours</button>
            </div>

            <div className="glass-card p-6 text-center hover:scale-105 transition-all duration-300 bg-green-500/10 border-l-4 border-green-400">
              <Calculator size={32} className="text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-50 mb-2">
                Exercices Pratiques
              </h3>
              <p className="text-slate-400 mb-4">
                Problèmes avec corrections détaillées
              </p>
              <button className="btn-primary">Faire des exercices</button>
            </div>

            <div className="glass-card p-6 text-center hover:scale-105 transition-all duration-300 bg-purple-500/10 border-l-4 border-purple-400">
              <FileText size={32} className="text-purple-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-50 mb-2">
                Fiches Synthèse
              </h3>
              <p className="text-slate-400 mb-4">
                Résumés et formules essentielles
              </p>
              <button className="btn-primary">Consulter les fiches</button>
            </div>
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default Physics;
