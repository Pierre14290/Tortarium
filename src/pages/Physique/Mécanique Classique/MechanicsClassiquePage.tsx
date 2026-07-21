import React from 'react';
import { Link } from 'react-router-dom';
import { Atom, ArrowRight, ArrowLeft } from 'lucide-react';

const Physics: React.FC = () => {
  const cours = [
    {
      title: 'Mécanique Classique Généralité',
      description: 'Statique, cinématique, cinétique, dynamique, énergie',
      path: '/physics/mechanics',
      temps: '3h',
      difficulté: 'moyen',
      statut: '',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      filter: 'généralités',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1754030707/M%C3%A9canique_Classique_clccwh.jpg',
    },
    {
      title: 'Chaîne de transmission',
      description: 'Couple, réducteur, arbre de transmission',
      path: '',
      temps: '30min',
      difficulté: 'moyen',
      statut: '',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/10',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1754033464/Cha%C3%AEne_De_Transmission_jij9af.png',
    },
    {
      title: 'Système de particules',
      description: 'Centre de masse',
      path: '',
      temps: '20min',
      difficulté: 'facile',
      statut: '',
      color: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-500/10',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823204/Longueurs_Segmentaires_Corps_Humain_olxdjs.png',
    },
  ];

  const fiches = [
    {
      title: 'Tableau des liaisons usuelles',
      description: '',
      path: '',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1754030707/M%C3%A9canique_Classique_clccwh.jpg',
    },
    {
      title: 'Fiche synthèse : Généralités de la mécanique classique',
      description: '',
      path: '',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1754030707/M%C3%A9canique_Classique_clccwh.jpg',
    },
  ];

  const exercices = [
    {
      title: 'Énergie',
      description: '',
      path: '/physics/exercices/QCMMécaniqueClassique',
      type: 'quiz',
      temps: '10min',
      difficulté: 'facile',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1754030707/M%C3%A9canique_Classique_clccwh.jpg',
    },
    {
      title: 'Chaîne de transmission',
      description: '',
      path: '',
      type: 'mini projet',
      temps: '2h',
      difficulté: 'moyen',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/10',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1754033464/Cha%C3%AEne_De_Transmission_jij9af.png',
    },
    {
      title: 'Système de particules',
      description: '',
      path: '',
      type: 'exercices',
      temps: '40min',
      difficulté: 'facile',
      color: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-500/10',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823204/Longueurs_Segmentaires_Corps_Humain_olxdjs.png',
    },
  ];

  return (
    <div className="min-h-screen cosmic-bg">
      {/* Header */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/physics"
            className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Retour à "Physique"
          </Link>
          <div className="flex items-center justify-center mb-6">
            <Atom size={48} className="text-green-400 mr-4 glow-text" />
            <h1 className="text-4xl md:text-6xl font-bold text-slate-50">
              Mécanique Classique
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
            Cours
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cours.map((cours, index) => {
              return (
                <div
                  key={index}
                  className={`glass-card p-6 hover:scale-105 transition-all duration-300 ${cours.bgColor} border-l-4 border-green-400 group cursor-pointer`}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden rounded-lg mb-4">
                    <img
                      src={cours.image}
                      alt={cours.title}
                      className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${cours.color} opacity-0 group-hover:opacity-0 transition-opacity`}
                    ></div>
                    <div className="absolute top-2 left-2">
                      <div
                        className={`p-2 rounded-lg bg-gradient-to-br ${cours.color}`}
                      ></div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-50 mb-2">
                    {cours.title}
                  </h3>
                  <p className="text-slate-400 mb-4 text-sm">
                    {cours.description}
                  </p>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-400">
                        {cours.temps}
                      </div>
                      <div className="text-xs text-slate-500">
                        Temps de lecture
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-cyan-400">
                        {cours.difficulté}
                      </div>
                      <div className="text-xs text-slate-500">Difficulté</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-yellow-400">
                        {cours.statut}
                      </div>
                      <div className="text-xs text-slate-500">Statut</div>
                    </div>
                  </div>

                  {cours.path ? (
                    <Link
                      to={cours.path}
                      className={`w-full bg-gradient-to-r ${cours.color} text-white py-2 px-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center space-x-2 group`}
                    >
                      <span>Explorer</span>
                      <ArrowRight
                        size={16}
                        className="transform group-hover:translate-x-1 transition-transform"
                      />
                    </Link>
                  ) : (
                    <button
                      className={`w-full bg-gradient-to-r ${cours.color} text-white py-2 px-4 rounded-lg opacity-60 cursor-not-allowed`}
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

      {/* Fiches Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-50 mb-12">
            Fiches
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fiches.map((fiches, index) => {
              return (
                <div
                  key={index}
                  className={`glass-card p-6 hover:scale-105 transition-all duration-300 ${fiches.bgColor} border-l-4 border-green-400 group cursor-pointer`}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden rounded-lg mb-4">
                    <img
                      src={fiches.image}
                      alt={fiches.title}
                      className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${fiches.color} opacity-0 group-hover:opacity-0 transition-opacity`}
                    ></div>
                    <div className="absolute top-2 left-2">
                      <div
                        className={`p-2 rounded-lg bg-gradient-to-br ${fiches.color}`}
                      ></div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-50 mb-2">
                    {fiches.title}
                  </h3>
                  <p className="text-slate-400 mb-4 text-sm">
                    {fiches.description}
                  </p>

                  {fiches.path ? (
                    <Link
                      to={fiches.path}
                      className={`w-full bg-gradient-to-r ${fiches.color} text-white py-2 px-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center space-x-2 group`}
                    >
                      <span>Explorer</span>
                      <ArrowRight
                        size={16}
                        className="transform group-hover:translate-x-1 transition-transform"
                      />
                    </Link>
                  ) : (
                    <button
                      className={`w-full bg-gradient-to-r ${fiches.color} text-white py-2 px-4 rounded-lg opacity-60 cursor-not-allowed`}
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

      {/* Exercices Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-50 mb-12">
            Exerce-toi
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {exercices.map((exercices, index) => {
              return (
                <div
                  key={index}
                  className={`glass-card p-6 hover:scale-105 transition-all duration-300 ${exercices.bgColor} border-l-4 border-green-400 group cursor-pointer`}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden rounded-lg mb-4">
                    <img
                      src={exercices.image}
                      alt={exercices.title}
                      className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${exercices.color} opacity-0 group-hover:opacity-0 transition-opacity`}
                    ></div>
                    <div className="absolute top-2 left-2">
                      <div
                        className={`p-2 rounded-lg bg-gradient-to-br ${exercices.color}`}
                      ></div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-50 mb-2">
                    {exercices.title}
                  </h3>
                  <p className="text-slate-400 mb-4 text-sm">
                    {exercices.description}
                  </p>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-400">
                        {exercices.temps}
                      </div>
                      <div className="text-xs text-slate-500">
                        Temps de lecture
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-cyan-400">
                        {exercices.difficulté}
                      </div>
                      <div className="text-xs text-slate-500">Difficulté</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-yellow-400">
                        {exercices.type}
                      </div>
                      <div className="text-xs text-slate-500">Type</div>
                    </div>
                  </div>

                  {exercices.path ? (
                    <Link
                      to={exercices.path}
                      className={`w-full bg-gradient-to-r ${exercices.color} text-white py-2 px-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center space-x-2 group`}
                    >
                      <span>Explorer</span>
                      <ArrowRight
                        size={16}
                        className="transform group-hover:translate-x-1 transition-transform"
                      />
                    </Link>
                  ) : (
                    <button
                      className={`w-full bg-gradient-to-r ${exercices.color} text-white py-2 px-4 rounded-lg opacity-60 cursor-not-allowed`}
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
    </div>
  );
};

export default Physics;
