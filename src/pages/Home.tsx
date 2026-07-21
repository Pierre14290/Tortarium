import React from 'react';
import { Link } from 'react-router-dom';
import {
  Calculator,
  Atom,
  Wrench,
  BookOpen,
  ArrowRight,
  Star,
  Sparkles,
} from 'lucide-react';

const Home: React.FC = () => {
  const sections = [
    {
      title: 'Mathématiques',
      description:
        "Embarque pour un voyages à travers l'univers des mathématiques à l'aide d'une carte interactive. Traverse des galaxies, des systèmes solaires encore inconnus, jusqu'où cet aventure te mènera ?",
      icon: Calculator,
      path: '/mathematics',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753945309/Math%C3%A9matique_wiabaa.jpg',
      gradient: 'from-blue-500 to-cyan-500',
      stats: { cours: 3, fiches: 1, exercices: 3 },
    },
    {
      title: 'Physique',
      description:
        'Découvre les lois fondamentales qui façonnent notre univers, de la particule la plus infime aux structures les plus vastes. La physique te permet de comprendre les mécanismes du réel et d’observer ce qui se cache derrière les phénomènes du quotidien.',
      icon: Atom,
      path: '/physics',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753945322/Physique_ste1ph.jpg',
      gradient: 'from-green-500 to-emerald-500',
      stats: { cours: 1, fiches: 0, exercices: 1 },
    },
    {
      title: 'Ingénierie',
      description:
        "Place à l'action ! Découvre le lien entre la théorie et la pratique, là où les idées se concrétises. Mécanique, électricité, robotique, ... l'ingénierie est un terrain d'innovation sans limite.",
      icon: Wrench,
      path: '/engineering',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753945304/Ing%C3%A9nierie_pad1j1.jpg',
      gradient: 'from-purple-500 to-pink-500',
      stats: { projets: 1 },
    },
    {
      title: 'Outils',
      description:
        'Des calculatrices intelligentes aux scripts personnalisés, cette section te donne les clés pour aller plus loin, plus vite.',
      icon: BookOpen,
      path: '/tools',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753945315/Outils_kligqp.jpg',
      gradient: 'from-orange-500 to-red-500',
      stats: { simulations: 0, calculateurs: 0, jeux: 1 },
    },
    {
      title: 'Histoires',
      description:
        "Rejoins Hermie la tortue dans ses aventures à la découverte du monde merveilleux des mathématiques et de la physique. Pas de grandes formules ou de calculs complexes, ces histoires vulgarisatrices te proposent une autre façon de comprendre le monde qui t'entoures.",
      icon: BookOpen,
      path: '/stories',
      image:
        'https://images.pexels.com/photos/1618606/pexels-photo-1618606.jpeg?auto=compress&cs=tinysrgb&w=800',
      gradient: 'from-emerald-500 to-teal-500',
      stats: { histoires: 1, niveaux: 3, 'hors-séries': 1 },
    },
  ];

  const recentUpdates = [
    {
      title: 'Nouveau cours sur les généralités de la mécanique classique',
      type: 'Cours',
      date: '30 Jui 2025',
      category: 'Mécanique classique',
      color: 'bg-blue-500/20 text-blue-400',
    },
    {
      title: "Série d'exercices sur la mécanique classique",
      type: 'Exercices',
      date: 'Prochainement',
      category: 'Mécanique classique',
      color: 'bg-green-500/20 text-green-400',
    },
    {
      title: 'Fiche synthèse : Lois de Newton',
      type: 'Fiche',
      date: 'Prochainement',
      category: 'Mécanique classique',
      color: 'bg-purple-500/20 text-purple-400',
    },
    {
      title: 'Calculatrice avancée',
      type: 'Outil',
      date: 'Prochainement',
      category: 'Mathématiques',
      color: 'bg-orange-500/20 text-orange-400',
    },
  ];

  return (
    <div className="min-h-screen cosmic-bg">
      {/* Hero Section */}
      <section className="relative pt-8 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center justify-center w-32 md:w-40 aspect-square rounded-full bg-slate-800/40 backdrop-blur-sm shadow-lg mx-auto hover:scale-105 transition-all duration-300">
            <img
              src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1760684451/Logo_V3_dffwow.png"
              alt="Logo"
              className="w-24 md:w-32 object-contain"
            />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-50 mb-6 leading-tight">
            Bienvenue dans le
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 glow-text">
              Tortarium
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Un espace de réflexion et d'exploration où se rencontrent les
            mathématiques, la physique et l'ingénierie. Découvrez mes projets,
            mes outils et mes ressources pédagogiques dans un environnement
            immersif et interactif.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/about" className="btn-primary">
              <span>Découvrir mon parcours</span>
              <ArrowRight size={20} className="ml-2" />
            </Link>
            <Link to="/mathematics" className="btn-secondary">
              Explorer l'univers mathématique
            </Link>
          </div>
        </div>

        {/* Floating elements */}
        <div
          className="absolute top-20 left-10 w-2 h-2 bg-cyan-400 rounded-full opacity-60 floating-animation"
          style={{ animationDelay: '0s' }}
        ></div>
        <div
          className="absolute top-40 right-20 w-1 h-1 bg-yellow-400 rounded-full opacity-80 floating-animation"
          style={{ animationDelay: '2s' }}
        ></div>
        <div
          className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-blue-400 rounded-full opacity-70 floating-animation"
          style={{ animationDelay: '4s' }}
        ></div>
      </section>

      {/* Main Sections - Alternating Layout */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-slate-50 mb-20">
            Explorez mes domaines d'expertise
          </h2>

          <div className="space-y-32">
            {sections.map((section, index) => {
              const Icon = section.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    isEven ? '' : 'lg:grid-flow-col-dense'
                  }`}
                >
                  {/* Image */}
                  <div
                    className={`relative group ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-2xl">
                      <img
                        src={section.image}
                        alt={section.title}
                        className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${section.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}
                      ></div>
                      <div className="absolute top-6 left-6">
                        <div
                          className={`p-4 rounded-xl bg-gradient-to-br ${section.gradient} shadow-lg`}
                        >
                          <Icon size={32} className="text-white" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`space-y-6 ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <h3 className="text-3xl md:text-4xl font-bold text-slate-50">
                        {section.title}
                      </h3>
                    </div>

                    <p className="text-lg text-slate-300 leading-relaxed">
                      {section.description}
                    </p>

                    {/* Stats */}
                    <div className="flex space-x-8">
                      {Object.entries(section.stats).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div
                            className={`text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${section.gradient}`}
                          >
                            {value}
                          </div>
                          <div className="text-sm text-slate-400 capitalize">
                            {key}
                          </div>
                        </div>
                      ))}
                    </div>

                    <Link
                      to={section.path}
                      className={`inline-flex items-center space-x-2 bg-gradient-to-r ${section.gradient} text-white font-medium px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl group`}
                    >
                      <span>Explorer {section.title}</span>
                      <ArrowRight
                        size={20}
                        className="transform group-hover:translate-x-1 transition-transform"
                      />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Updates & Statistics */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Updates */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                Mises à jour récentes
              </h2>
              <div className="space-y-4">
                {recentUpdates.map((update, index) => (
                  <div
                    key={index}
                    className="glass-card p-6 hover:scale-105 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${update.color}`}
                        >
                          {update.type}
                        </span>
                        <span className="text-sm text-slate-400">
                          {update.category}
                        </span>
                      </div>
                      <span className="text-sm text-slate-500">
                        {update.date}
                      </span>
                    </div>
                    <h3 className="font-semibold text-slate-50 hover:text-green-400 cursor-pointer transition-colors">
                      {update.title}
                    </h3>
                  </div>
                ))}
              </div>
            </div>

            {/* Statistics */}
            <div>
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                Statistiques
              </h2>
              <div className="glass-card p-6">
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-400 glow-text">
                      3
                    </div>
                    <div className="text-sm text-slate-400">
                      Cours disponibles
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cyan-400 glow-text">
                      4
                    </div>
                    <div className="text-sm text-slate-400">
                      Exercices corrigés
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-yellow-400 glow-text">
                      1
                    </div>
                    <div className="text-sm text-slate-400">
                      Fiches synthèses
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-400 glow-text">
                      0
                    </div>
                    <div className="text-sm text-slate-400">Simulateurs</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-400 glow-text">
                      2
                    </div>
                    <div className="text-sm text-slate-400">Histoires</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Project */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-50 mb-6">
            Projet en vedette
          </h2>
          <div className="glass-card p-8">
            <div className="flex items-center justify-center mb-6">
              <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500">
                <Wrench size={32} className="text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-slate-50 mb-4">
              Frein Électromagnétique pour VTT Enfant
            </h3>
            <p className="text-slate-300 mb-8 leading-relaxed">
              Conception et réalisation d'un système de freinage
              électromagnétique innovant pour vélos d'enfants. Ce projet combine
              électronique, mécanique et sécurité pour créer une solution de
              freinage progressive et sûre.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/engineering" className="btn-primary">
                Voir le projet complet
              </Link>
              <button className="btn-secondary">
                Télécharger la documentation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
