import React from 'react';
import { Link } from 'react-router-dom';
import { Atom, ArrowRight, ArrowLeft } from 'lucide-react';

const Physics: React.FC = () => {
  const cours = [
    {
      title: 'Équations différentielles linéaires du premier ordre',
      description: '',
      path: '/maths/equa_diff_ordre_1',
      temps: '1h',
      difficulté: 'facile',
      statut: '',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/10',
      filter: 'equa_diff',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756213596/%C3%89qua-Diff_Ordre_1_szwdbl.png',
    },
    {
      title: 'Équations différentielles linéaires du deuxième ordre',
      description: '',
      path: '',
      temps: '',
      difficulté: '',
      statut: '',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/10',
      image:
        'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      title: 'Dérivées',
      description: '',
      path: '',
      temps: '',
      difficulté: '',
      statut: '',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      image:
        'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      title: "Équations différentielles linéaires d'ordre n",
      description: '',
      path: '',
      temps: '',
      difficulté: '',
      statut: '',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/10',
      image:
        'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      title: 'Intégrales simples',
      description: '',
      path: '',
      temps: '',
      difficulté: '',
      statut: '',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      image:
        'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      title: 'Opérateurs vectoriels',
      description: '',
      path: '',
      temps: '',
      difficulté: '',
      statut: '',
      color: 'from-purple-500 to-indigo-500',
      bgColor: 'bg-purple-500/10',
      image:
        'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      title: 'Équations différentielles non linéaires',
      description: '',
      path: '',
      temps: '',
      difficulté: '',
      statut: '',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/10',
      image:
        'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      title: 'Intégrales multiples',
      description: '',
      path: '',
      temps: '',
      difficulté: '',
      statut: '',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      image:
        'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  const fiches = [
    {
      title:
        'Fiche synthèse : Équations différentielles linéaires du premier ordre',
      description: '',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/10',
      image:
        'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      title: 'Formulaire de dérivées',
      description: '',
      path: '/maths/fiches/formulaire_dérivées',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1758633189/Domaine_Analyse_flp7o2.png',
    },
    {
      title: 'Tableau des primitives usuelles',
      description: '',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      image:
        'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  const exercices = [
    {
      title: 'Équations différentielles linéaires du premier ordre',
      description: '',
      path: '/maths/exercices/equa_diff_ordre_1_exercices_1',
      type: 'exercices',
      temps: '',
      difficulté: 'facile-moyen',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/10',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756213596/%C3%89qua-Diff_Ordre_1_szwdbl.png',
    },
    {
      title: 'Équations différentielles linéaires du premier ordre',
      description: '',
      path: '/maths/exercices/equa_diff_ordre_1_qcm',
      type: 'QCM',
      temps: '',
      difficulté: 'facile',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/10',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756213596/%C3%89qua-Diff_Ordre_1_szwdbl.png',
    },
    {
      title: 'Intégrales simples et doubles',
      description: '',
      type: '',
      temps: '',
      difficulté: '',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      image:
        'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  return (
    <div className="min-h-screen cosmic-bg">
      {/* Header */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/mathematics"
            className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Retour à "Mathématiques"
          </Link>
          <div className="flex items-center justify-center mb-6">
            <Atom size={48} className="text-green-400 mr-4 glow-text" />
            <h1 className="text-4xl md:text-6xl font-bold text-slate-50">
              Analyse
            </h1>
          </div>
          <p className="text-center text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            L'analyse mathématique est la branche des mathématiques qui étudie
            les fonctions, les limites, les dérivées, les intégrales et les
            séries infinies. Elle est fondamentale pour comprendre le calcul
            différentiel et intégral, et a des applications dans presque tous
            les domaines scientifiques.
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
