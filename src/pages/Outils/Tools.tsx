import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Calculator,
  Atom,
  Zap,
  Eye,
  Code,
  ExternalLink,
  Star,
  Filter,
  Search,
} from 'lucide-react';

const Tools: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [searchTerm, setSearchTerm] = useState('');

  const tools = [
    {
      title: 'Jeu "2 pommes, 3 pains"',
      description: 'Jeu de rapidité et de mémorisation',
      icon: Calculator,
      category: 'Jeux',
      difficulty: 'Débutant',
      rating: 0,
      features: ['Mode de jeu "Chronomètre"', 'Mode de jeu "Survie"'],
      demo: '/jeux/2Pommes3Pains',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Calculatrice Scientifique Avancée',
      description:
        'Calculatrice complète avec fonctions mathématiques, trigonométriques, logarithmiques et support des nombres complexes.',
      icon: Calculator,
      category: 'Mathématiques',
      difficulty: 'Débutant',
      rating: 4.8,
      features: [
        'Calculs complexes',
        'Graphiques 2D/3D',
        'Historique',
        'Export PDF',
        'Mode symbolique',
      ],
      codeAvailable: true,
      demo: '#',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: "Simulateur d'Ondes Interactif",
      description:
        'Visualisation en temps réel des ondes mécaniques et électromagnétiques avec contrôles paramétriques avancés.',
      icon: Atom,
      category: 'Physique',
      difficulty: 'Intermédiaire',
      rating: 4.9,
      features: [
        'Animation temps réel',
        'Paramètres ajustables',
        'Mesures précises',
        'Export vidéo',
        "Superposition d'ondes",
      ],
      codeAvailable: true,
      demo: '#',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
    },
    {
      title: 'Analyseur de Circuits Électriques',
      description:
        "Outil complet d'analyse et de simulation de circuits électriques et électroniques avec solveur SPICE intégré.",
      icon: Zap,
      category: 'Électronique',
      difficulty: 'Avancé',
      rating: 4.7,
      features: [
        'Analyse AC/DC',
        'Réponse fréquentielle',
        'Diagrammes de Bode',
        'SPICE intégré',
        'Optimisation',
      ],
      codeAvailable: true,
      demo: '#',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/10',
    },
    {
      title: "Convertisseur d'Unités Universel",
      description:
        'Conversion rapide et précise entre plus de 200 unités physiques avec support des systèmes métrique et impérial.',
      icon: BookOpen,
      category: 'Utilitaires',
      difficulty: 'Débutant',
      rating: 4.6,
      features: [
        '200+ unités',
        'Historique',
        'Favoris',
        'Mode hors ligne',
        'API intégrée',
      ],
      codeAvailable: false,
      demo: '#',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      title: 'Traceur de Fonctions 3D',
      description:
        "Graphique interactif pour visualiser et analyser les fonctions mathématiques en 2D et 3D avec outils d'analyse.",
      icon: Calculator,
      category: 'Mathématiques',
      difficulty: 'Intermédiaire',
      rating: 4.8,
      features: [
        'Graphiques 3D',
        'Analyse complète',
        'Tangentes',
        'Intégration',
        'Animations',
      ],
      codeAvailable: true,
      demo: '#',
      color: 'from-indigo-500 to-purple-500',
      bgColor: 'bg-indigo-500/10',
    },
    {
      title: 'Simulateur Optique Avancé',
      description:
        'Simulation complète des phénomènes optiques : réflexion, réfraction, diffraction et interférences.',
      icon: Eye,
      category: 'Physique',
      difficulty: 'Intermédiaire',
      rating: 4.7,
      features: [
        'Rayons lumineux',
        'Lentilles',
        'Miroirs',
        'Interférences',
        'Polarisation',
      ],
      codeAvailable: true,
      demo: '#',
      color: 'from-pink-500 to-red-500',
      bgColor: 'bg-pink-500/10',
    },
    {
      title: 'Générateur de Matrices',
      description:
        "Outil complet pour les opérations matricielles et l'algèbre linéaire avec solveur de systèmes intégré.",
      icon: Calculator,
      category: 'Mathématiques',
      difficulty: 'Avancé',
      rating: 4.9,
      features: [
        'Déterminant',
        'Inverse',
        'Diagonalisation',
        'Systèmes linéaires',
        'Valeurs propres',
      ],
      codeAvailable: true,
      demo: '#',
      color: 'from-teal-500 to-cyan-500',
      bgColor: 'bg-teal-500/10',
    },
    {
      title: 'Analyseur Spectral FFT',
      description:
        'Analyse fréquentielle avancée de signaux avec FFT rapide, filtres numériques et spectrogrammes.',
      icon: Atom,
      category: 'Signal',
      difficulty: 'Avancé',
      rating: 4.8,
      features: [
        'FFT rapide',
        'Filtres',
        'Spectrogramme',
        'Export données',
        'Fenêtrage',
      ],
      codeAvailable: true,
      demo: '#',
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      title: 'Calculateur Statistique',
      description:
        "Statistiques descriptives et inférentielles complètes avec tests d'hypothèses et visualisations.",
      icon: Calculator,
      category: 'Statistiques',
      difficulty: 'Intermédiaire',
      rating: 4.6,
      features: [
        'Tests statistiques',
        'Distributions',
        'Régression',
        'Graphiques',
        'ANOVA',
      ],
      codeAvailable: false,
      demo: '#',
      color: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-500/10',
    },
  ];

  const categories = [
    'Tous',
    'Mathématiques',
    'Physique',
    'Électronique',
    'Utilitaires',
    'Signal',
    'Statistiques',
    'Jeux',
  ];

  const filteredTools = tools.filter((tool) => {
    const matchesCategory =
      selectedCategory === 'Tous' || tool.category === selectedCategory;
    const matchesSearch =
      tool.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Débutant':
        return 'bg-green-500/20 text-green-400';
      case 'Intermédiaire':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'Avancé':
        return 'bg-red-500/20 text-red-400';
      default:
        return 'bg-slate-500/20 text-slate-400';
    }
  };

  return (
    <div className="min-h-screen cosmic-bg">
      {/* Header */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <BookOpen size={48} className="text-orange-400 mr-4 glow-text" />
            <h1 className="text-4xl md:text-6xl font-bold text-slate-50">
              Outils Interactifs
            </h1>
          </div>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            Collection d'outils interactifs pour l'apprentissage et la
            résolution de problèmes en mathématiques, physique et ingénierie.
            Chaque outil est conçu pour être intuitif, pédagogique et
            performant.
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
        <div className="max-w-7xl mx-auto">
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto mb-8">
            <Search
              size={20}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Rechercher un outil..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center justify-center space-x-4 mb-4">
            <Filter size={20} className="text-slate-400" />
            <span className="text-slate-300 font-medium">Catégories :</span>
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-orange-600 text-white shadow-lg shadow-orange-500/25'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-50 mb-2">
              {filteredTools.length} outil{filteredTools.length > 1 ? 's' : ''}{' '}
              disponible{filteredTools.length > 1 ? 's' : ''}
            </h2>
            {selectedCategory !== 'Tous' && (
              <p className="text-slate-400">Catégorie : {selectedCategory}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <div
                  key={index}
                  className={`glass-card p-6 hover:scale-105 transition-all duration-300 ${tool.bgColor} border-l-4 border-orange-400 group`}
                >
                  {/* Tool Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div
                        className={`p-3 rounded-lg bg-gradient-to-br ${tool.color} mr-3 group-hover:scale-110 transition-transform`}
                      >
                        <Icon size={24} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-50 group-hover:text-orange-400 transition-colors">
                          {tool.title}
                        </h3>
                        <div className="flex items-center mt-1 space-x-2">
                          <span className="text-sm text-slate-400">
                            {tool.category}
                          </span>
                          <div className="flex items-center">
                            <Star size={14} className="text-yellow-400 mr-1" />
                            <span className="text-sm font-medium text-slate-300">
                              {tool.rating}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(
                        tool.difficulty
                      )}`}
                    >
                      {tool.difficulty}
                    </span>
                  </div>

                  {/* Tool Description */}
                  <p className="text-slate-400 mb-4 text-sm leading-relaxed">
                    {tool.description}
                  </p>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-slate-200 mb-2">
                      Fonctionnalités :
                    </h4>
                    <div className="grid grid-cols-1 gap-1">
                      {tool.features
                        .slice(0, 4)
                        .map((feature, featureIndex) => (
                          <div
                            key={featureIndex}
                            className="flex items-center text-sm text-slate-400"
                          >
                            <span
                              className={`w-1 h-1 rounded-full bg-gradient-to-r ${tool.color} mr-2`}
                            ></span>
                            {feature}
                          </div>
                        ))}
                      {tool.features.length > 4 && (
                        <div className="text-sm text-slate-500 mt-1">
                          +{tool.features.length - 4} autres fonctionnalités
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-2">
                    <Link
                      to={`${tool.demo}`}
                      className={`flex items-center px-4 py-2 bg-gradient-to-r ${tool.color} text-white rounded-lg hover:opacity-90 transition-all duration-300 transform hover:scale-105 text-sm font-medium`}
                    >
                      <ExternalLink size={14} className="mr-2" />
                      <span>Utiliser l'outil</span>
                    </Link>
                    {tool.codeAvailable && (
                      <button className="flex items-center px-4 py-2 bg-slate-700/50 text-slate-200 rounded-lg hover:bg-slate-600/50 transition-colors text-sm">
                        <Code size={14} className="mr-2" />
                        Code source
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {filteredTools.length === 0 && (
            <div className="text-center py-12">
              <div className="text-slate-400 text-lg mb-4">
                Aucun outil trouvé
              </div>
              <p className="text-slate-500">
                Essayez de modifier vos critères de recherche ou de filtrage.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-50 mb-12">
            Statistiques des Outils
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="glass-card p-6 bg-orange-500/10 border-l-4 border-orange-400">
              <div className="text-3xl font-bold text-orange-400 mb-2 glow-text">
                {tools.length}
              </div>
              <div className="text-slate-400">Outils disponibles</div>
            </div>
            <div className="glass-card p-6 bg-blue-500/10 border-l-4 border-blue-400">
              <div className="text-3xl font-bold text-blue-400 mb-2 glow-text">
                {categories.length - 1}
              </div>
              <div className="text-slate-400">Catégories</div>
            </div>
            <div className="glass-card p-6 bg-green-500/10 border-l-4 border-green-400">
              <div className="text-3xl font-bold text-green-400 mb-2 glow-text">
                {tools.filter((t) => t.codeAvailable).length}
              </div>
              <div className="text-slate-400">Code source disponible</div>
            </div>
            <div className="glass-card p-6 bg-purple-500/10 border-l-4 border-purple-400">
              <div className="text-3xl font-bold text-purple-400 mb-2 glow-text">
                4.7
              </div>
              <div className="text-slate-400">Note moyenne</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tools;
