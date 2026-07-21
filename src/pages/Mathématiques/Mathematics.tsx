import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calculator,
  Zap,
  Eye,
  Search,
  BookOpen,
  FileText,
  Wrench,
  Sigma,
  Radical,
  TriangleRight,
  Braces,
  BarChart3,
  ListOrdered,
  Activity,
  ArrowRight,
} from 'lucide-react';
import MathMap from '../../components/MathMap';

const Mathematics: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const topics = [
    {
      title: 'Analyse',
      description: 'Calcul infitésimal',
      path: '/domaine/analyse',
      icon: Sigma,
      courses: 1,
      exercises: 2,
      fiches: 0,
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/10',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753946271/Analyse_ewow7n.png',
    },
    {
      title: 'Algèbre',
      description: '',
      path: '/domaine/algebre',
      icon: Radical,
      courses: 1,
      exercises: 1,
      fiches: 0,
      color: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-500/10',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753946276/Alg%C3%A8bre_jpk8ws.jpg',
    },
    {
      title: 'Fondement',
      description: '',
      icon: Braces,
      courses: 0,
      exercises: 0,
      fiches: 0,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      image: '',
    },
    {
      title: 'Géométrie',
      description: '',
      icon: TriangleRight,
      courses: 0,
      exercises: 0,
      fiches: 0,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      image: '',
    },
    {
      title: 'Probabilités-Statistiques',
      description: '',
      icon: BarChart3,
      courses: 0,
      exercises: 0,
      fiches: 0,
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-500/10',
      image: '',
    },
    {
      title: 'Mathématiques Discrètes',
      description: '',
      icon: ListOrdered,
      courses: 0,
      exercises: 0,
      fiches: 0,
      color: 'from-purple-500 to-indigo-500',
      bgColor: 'bg-purple-500/10',
      image: '',
    },
    {
      title: 'Mathématiques Appliquées',
      description: '',
      icon: Activity,
      courses: 0,
      exercises: 0,
      fiches: 0,
      color: 'from-amber-800 to-yellow-100',
      bgColor: 'bg-amber-500/10',
      image: '',
    },
  ];

  // Structure de données pour la carte interactive
  const mathsUniverse = {
    core: {
      id: 'maths',
      label: 'Mathématiques',
      level: 0,
      type: 'core',
      x: 400,
      y: 300,
    },
    galaxies: [
      {
        id: 'algebre',
        label: 'Algèbre',
        level: 1,
        type: 'galaxy',
        x: 200,
        y: 150,
        color: 'from-blue-500 to-cyan-500',
      },
      {
        id: 'analyse',
        label: 'Analyse',
        level: 1,
        type: 'galaxy',
        x: 600,
        y: 150,
        color: 'from-green-500 to-emerald-500',
      },
      {
        id: 'geometrie',
        label: 'Géométrie',
        level: 1,
        type: 'galaxy',
        x: 150,
        y: 450,
        color: 'from-purple-500 to-pink-500',
      },
      {
        id: 'probabilites',
        label: 'Probabilités',
        level: 1,
        type: 'galaxy',
        x: 650,
        y: 450,
        color: 'from-orange-500 to-red-500',
      },
      {
        id: 'logique',
        label: 'Logique',
        level: 1,
        type: 'galaxy',
        x: 400,
        y: 100,
        color: 'from-indigo-500 to-purple-500',
      },
      {
        id: 'numerique',
        label: 'Analyse Numérique',
        level: 1,
        type: 'galaxy',
        x: 400,
        y: 500,
        color: 'from-teal-500 to-cyan-500',
      },
    ],
    systems: [
      {
        id: 'polynomes',
        label: 'Polynômes',
        parentId: 'algebre',
        level: 2,
        type: 'system',
        x: 180,
        y: 120,
      },
      {
        id: 'matrices',
        label: 'Matrices',
        parentId: 'algebre',
        level: 2,
        type: 'system',
        x: 220,
        y: 180,
      },
      {
        id: 'suites',
        label: 'Suites',
        parentId: 'analyse',
        level: 2,
        type: 'system',
        x: 580,
        y: 120,
      },
      {
        id: 'derivees',
        label: 'Dérivées',
        parentId: 'analyse',
        level: 2,
        type: 'system',
        x: 620,
        y: 180,
      },
      {
        id: 'vecteurs',
        label: 'Vecteurs',
        parentId: 'geometrie',
        level: 2,
        type: 'system',
        x: 130,
        y: 420,
      },
      {
        id: 'distributions',
        label: 'Distributions',
        parentId: 'probabilites',
        level: 2,
        type: 'system',
        x: 630,
        y: 420,
      },
    ],
  };

  const resources = [
    {
      title: 'Cours Interactifs',
      description: 'Théorie structurée avec visualisations',
      icon: BookOpen,
      count: '45 cours',
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Exercices Pratiques',
      description: 'Problèmes classés par difficulté',
      icon: Calculator,
      count: '128 exercices',
      color: 'text-green-400',
      bgColor: 'bg-green-500/10',
    },
    {
      title: 'Fiches Synthèse',
      description: 'Résumés et formules essentielles',
      icon: FileText,
      count: '32 fiches',
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
    },
    {
      title: 'Outils Interactifs',
      description: 'Calculatrices et simulateurs',
      icon: Wrench,
      count: '12 outils',
      color: 'text-orange-400',
      bgColor: 'bg-orange-500/10',
    },
  ];

  return (
    <div className="min-h-screen cosmic-bg">
      {/* Header */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <Calculator size={48} className="text-cyan-400 mr-4 glow-text" />
            <h1 className="text-4xl md:text-6xl font-bold text-slate-50">
              Univers Mathématique
            </h1>
          </div>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            Embarque pour un voyages à travers l'univers des mathématiques à
            l'aide d'une carte interactive. Traverse des galaxies, des systèmes
            solaires encore inconnus, jusqu'où cet aventure te mènera ?
          </p>
        </div>
      </section>
      <h2 className="text-2xl font-bold mb-4 text-center">
        Carte interactive des domaines mathématiques
      </h2>
      <div className="relative">
        <MathMap />
      </div>

      {/* Topics Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-50 mb-12">
            Domaines des mathématiques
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
                      className={`absolute inset-0 bg-gradient-to-br ${topic.color} opacity-20 group-hover:opacity-30 transition-opacity`}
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

      {/* Resources Overview
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-50 mb-12">
            Ressources Disponibles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {resources.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <div
                  key={index}
                  className={`glass-card p-6 text-center hover:scale-105 transition-all duration-300 ${resource.bgColor} border-l-4 border-cyan-400`}
                >
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${resource.color} bg-slate-700/50 mb-4`}
                  >
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-50 mb-2">
                    {resource.title}
                  </h3>
                  <p className="text-slate-400 mb-4 text-sm">
                    {resource.description}
                  </p>
                  <div className={`text-lg font-semibold ${resource.color}`}>
                    {resource.count}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default Mathematics;
