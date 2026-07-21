import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Wrench,
  ExternalLink,
  Github,
  Calendar,
  Tag,
  Filter,
  Star,
  ArrowRight,
} from 'lucide-react';

const Engineering: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('Tous');

  const projects = [
    {
      title: 'Frein Électromagnétique pour VTT Enfant',
      description:
        "Dimensionnement mécanique et électromagnétique d'un frein automatique imaginé pour l'initiation au VTT de descente pour les enfants. Cette étude inclue également une modélisation 3D du système",
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752573389/Photo_Titre_nmnyet.png',
      category: 'Mécatronique',
      date: '2023',
      technologies: ['Mécanique', 'Électromagnétisme', 'CAO', 'Électricité'],
      status: 'Terminé',
      featured: true,
      rating: 0,
      features: [
        'Freinage progressif et sûr',
        'Dimensionnable pour tout utilisateur',
        'Système de sécurité intégré',
        'Design ergonomique',
      ],
      links: {
        demo: '#',
        github: '#',
        documentation: '#',
      },
    },
    {
      title: 'Frein Électromagnétique pour VTT Enfant',
      description:
        "Dimensionnement mécanique et électromagnétique d'un frein automatique imaginé pour l'initiation au VTT de descente pour les enfants. Cette étude inclue également une modélisation 3D du système",
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752573389/Photo_Titre_nmnyet.png',
      category: 'Mécatronique',
      date: '2023',
      technologies: ['Mécanique', 'Électromagnétisme', 'CAO', 'Électricité'],
      status: 'Terminé',
      featured: false,
      rating: 0,
      features: [
        'Freinage progressif et sûr',
        'Dimensionnable pour tout utilisateur',
        'Système de sécurité intégré',
        'Design ergonomique',
      ],
      links: {
        demo: '#',
        github: '#',
        documentation: '#',
      },
    },
    /*
    {
      title: 'Système de Contrôle Automatique',
      description: 'Développement d\'un système de régulation PID pour le contrôle de température dans un four industriel avec interface de monitoring temps réel.',
      image: 'https://images.pexels.com/photos/159775/factory-industry-industrial-building-159775.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Automatique',
      date: '2024',
      technologies: ['MATLAB', 'Simulink', 'C++', 'HMI'],
      status: 'Terminé',
      featured: false,
      rating: 4.7,
      features: [
        'Régulation PID optimisée',
        'Interface de monitoring',
        'Système d\'alarmes',
        'Historique des données'
      ],
      links: {
        demo: '#',
        github: '#',
        documentation: '#'
      }
    },
    {
      title: 'Analyse Vibratoire par IA',
      description: 'Application d\'intelligence artificielle pour l\'analyse prédictive des vibrations mécaniques et la détection d\'anomalies en temps réel.',
      image: 'https://images.pexels.com/photos/8566473/pexels-photo-8566473.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'IA & Mécanique',
      date: '2024',
      technologies: ['Python', 'TensorFlow', 'NumPy', 'Pandas'],
      status: 'En cours',
      featured: false,
      rating: 4.8,
      features: [
        'Détection automatique d\'anomalies',
        'Prédiction de maintenance',
        'Analyse spectrale avancée',
        'Tableaux de bord interactifs'
      ],
      links: {
        demo: '#',
        github: '#'
      }
    },
    {
      title: 'Optimisation Énergétique IoT',
      description: 'Système d\'optimisation de la consommation énergétique pour bâtiments intelligents avec capteurs IoT distribués.',
      image: 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Énergétique',
      date: '2023',
      technologies: ['IoT', 'Python', 'Node.js', 'MongoDB'],
      status: 'Terminé',
      featured: false,
      rating: 4.6,
      features: [
        'Capteurs IoT distribués',
        'Algorithmes d\'optimisation',
        'Interface web responsive',
        'Rapports automatisés'
      ],
      links: {
        demo: '#',
        github: '#',
        documentation: '#'
      }
    },
    {
      title: 'Simulation CFD Avancée',
      description: 'Développement d\'outils personnalisés pour la simulation de dynamique des fluides computationnelle avec calcul haute performance.',
      image: 'https://images.pexels.com/photos/73873/solar-panel-array-power-sun-electricity-73873.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Simulation',
      date: '2023',
      technologies: ['OpenFOAM', 'Python', 'ParaView', 'HPC'],
      status: 'Terminé',
      featured: false,
      rating: 4.9,
      features: [
        'Maillage automatique',
        'Solveurs optimisés',
        'Post-traitement avancé',
        'Calcul haute performance'
      ],
      links: {
        demo: '#',
        documentation: '#'
      }
    },
    {
      title: 'Robotique Collaborative',
      description: 'Prototype de robot collaboratif pour l\'assistance en assemblage industriel avec vision par ordinateur et planification de trajectoire.',
      image: 'https://images.pexels.com/photos/8566526/pexels-photo-8566526.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Robotique',
      date: '2023',
      technologies: ['ROS', 'C++', 'Python', 'OpenCV'],
      status: 'Prototype',
      featured: false,
      rating: 4.5,
      features: [
        'Vision par ordinateur',
        'Planification de trajectoire',
        'Interface homme-machine',
        'Sécurité collaborative'
      ],
      links: {
        demo: '#',
        github: '#'
      }
    }
  */
  ];

  const categories = [
    'Tous',
    'Mécatronique',
    'Automatique',
    'IA & Mécanique',
    'Énergétique',
    'Simulation',
    'Robotique',
  ];

  const filteredProjects =
    selectedFilter === 'Tous'
      ? projects
      : projects.filter((project) => project.category === selectedFilter);

  const featuredProject = projects.find((p) => p.featured);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Terminé':
        return 'bg-green-500/20 text-green-400';
      case 'En cours':
        return 'bg-blue-500/20 text-blue-400';
      case 'Prototype':
        return 'bg-yellow-500/20 text-yellow-400';
      default:
        return 'bg-slate-500/20 text-slate-400';
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      Mécatronique: 'from-blue-500 to-cyan-500',
      Automatique: 'from-green-500 to-emerald-500',
      'IA & Mécanique': 'from-purple-500 to-pink-500',
      Énergétique: 'from-orange-500 to-red-500',
      Simulation: 'from-indigo-500 to-purple-500',
      Robotique: 'from-teal-500 to-cyan-500',
    };
    return (
      colors[category as keyof typeof colors] || 'from-slate-500 to-slate-600'
    );
  };

  return (
    <div className="min-h-screen cosmic-bg">
      {/* Header */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <Wrench size={48} className="text-purple-400 mr-4 glow-text" />
            <h1 className="text-4xl md:text-6xl font-bold text-slate-50">
              Ingénierie
            </h1>
          </div>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            Découvrez mes projets d'ingénierie.
          </p>
        </div>
      </section>

      {/* Featured Project */}
      {featuredProject && (
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-50 mb-2">
                Projet en Vedette
              </h2>
              <div className="flex items-center justify-center space-x-2">
                <Star size={20} className="text-yellow-400" />
                <span className="text-slate-300">
                  Projet phare de cette année
                </span>
              </div>
            </div>

            <div className="glass-card p-8 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="relative group">
                  <img
                    src={featuredProject.image}
                    alt={featuredProject.title}
                    className="w-full h-80 object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${getCategoryColor(
                      featuredProject.category
                    )} opacity-20 rounded-xl`}
                  ></div>
                  <div className="absolute top-4 left-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                        featuredProject.status
                      )}`}
                    >
                      {featuredProject.status}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 flex items-center space-x-1 bg-slate-900/50 px-2 py-1 rounded-full">
                    <Star size={14} className="text-yellow-400" />
                    <span className="text-white text-sm">
                      {featuredProject.rating}
                    </span>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-3xl font-bold text-slate-50 mb-2">
                      {featuredProject.title}
                    </h3>
                    <p className="text-slate-300 leading-relaxed">
                      {featuredProject.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {featuredProject.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-slate-700/50 text-slate-300 text-sm rounded-full border border-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-slate-200">
                      Fonctionnalités clés :
                    </h4>
                    <ul className="space-y-1">
                      {featuredProject.features.map((feature, index) => (
                        <li
                          key={index}
                          className="flex items-center text-slate-300"
                        >
                          <span className="text-purple-400 mr-2">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {featuredProject.links.demo && (
                      <Link to="/engineering/vtt-brake" className="btn-primary">
                        <ExternalLink size={16} className="mr-2" />
                        Voir le projet complet
                      </Link>
                    )}
                    {featuredProject.links.github && (
                      <button className="btn-secondary">
                        <Github size={16} className="mr-2" />
                        Code source
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Filter */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <Filter size={20} className="text-slate-400" />
            <span className="text-slate-300 font-medium">
              Filtrer par catégorie :
            </span>
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedFilter(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedFilter === category
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-50 mb-12">
            Mes Projets {selectedFilter !== 'Tous' && `- ${selectedFilter}`}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects
              .filter((p) => !p.featured)
              .map((project, index) => (
                <div
                  key={index}
                  className="glass-card overflow-hidden hover:scale-105 transition-all duration-300 group"
                >
                  {/* Project Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${getCategoryColor(
                        project.category
                      )} opacity-20 group-hover:opacity-30 transition-opacity`}
                    ></div>
                    <div className="absolute top-4 left-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getCategoryColor(
                          project.category
                        )} text-white`}
                      >
                        {project.category}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          project.status
                        )}`}
                      >
                        {project.status}
                      </span>
                    </div>
                    <div className="absolute bottom-4 right-4 flex items-center space-x-1 bg-slate-900/50 px-2 py-1 rounded-full">
                      <Star size={12} className="text-yellow-400" />
                      <span className="text-white text-xs">
                        {project.rating}
                      </span>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-slate-50 group-hover:text-purple-400 transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex items-center text-sm text-slate-500">
                        <Calendar size={14} className="mr-1" />
                        {project.date}
                      </div>
                    </div>

                    <p className="text-slate-400 mb-4 text-sm line-clamp-3">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1">
                        {project.technologies
                          .slice(0, 3)
                          .map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className="px-2 py-1 bg-slate-700/50 text-slate-400 text-xs rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                        {project.technologies.length > 3 && (
                          <span className="px-2 py-1 bg-slate-700/50 text-slate-400 text-xs rounded-full">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="flex flex-wrap gap-2">
                      {project.links.demo &&
                        (project.title ===
                        'Frein Électromagnétique pour VTT Enfant' ? (
                          <Link
                            to="/engineering/template_plan"
                            className={`flex items-center px-3 py-1 bg-gradient-to-r ${getCategoryColor(
                              project.category
                            )} text-white text-sm rounded-lg hover:opacity-90 transition-opacity`}
                          >
                            <ExternalLink size={12} className="mr-1" />
                            Voir projet
                          </Link>
                        ) : (
                          <button
                            className={`flex items-center px-3 py-1 bg-gradient-to-r ${getCategoryColor(
                              project.category
                            )} text-white text-sm rounded-lg hover:opacity-90 transition-opacity`}
                          >
                            <ExternalLink size={12} className="mr-1" />
                            Démo
                          </button>
                        ))}
                      {project.links.github && (
                        <button className="flex items-center px-3 py-1 bg-slate-700 text-slate-200 text-sm rounded-lg hover:bg-slate-600 transition-colors">
                          <Github size={12} className="mr-1" />
                          Code
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Technologies Overview
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-50 mb-12">
            Technologies Maîtrisées
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              'Python',
              'MATLAB',
              'C++',
              'JavaScript',
              'TensorFlow',
              'ROS',
              'OpenFOAM',
              'Arduino',
              'Node.js',
              'MongoDB',
              'Docker',
              'Git',
            ].map((tech, index) => (
              <div
                key={index}
                className="glass-card p-4 hover:scale-105 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Tag size={20} className="text-white" />
                </div>
                <span className="text-sm font-medium text-slate-300">
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default Engineering;
