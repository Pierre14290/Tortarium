import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Book,
  Star,
  Clock,
  Users,
  Filter,
  Search,
} from 'lucide-react';

const Stories: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState('Tous');
  const [searchTerm, setSearchTerm] = useState('');

  const stories = [
    {
      id: 'hermie-triangles',
      title: '3 points pour mesurer le monde',
      description:
        'Suivez Hermie dans sa découverte des propriétés des triangles à travers une aventure géométrique pleine de surprises.',
      level: 'Collège',
      subject: 'Géométrie',
      duration: '30 min',
      image:
        'https://images.pexels.com/photos/1618606/pexels-photo-1618606.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 0,
      concepts: ['Géométrie', 'Pythagore', 'Thalès', 'Al-Kaashi'],
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
    },
    // Placeholder pour futures histoires
    {
      id: 'placeholder-lycee',
      title: 'La course impossible (Bientôt disponible)',
      description: '',
      level: 'Lycée',
      subject: 'Analyse',
      duration: '20 min',
      image:
        'https://images.pexels.com/photos/60582/newton-s-cradle-balls-sphere-action-60582.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 0,
      concepts: ['Analyse', 'Newton', 'Dérivée'],
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      comingSoon: true,
    },
    {
      id: 'hors_serie_1',
      title: "Un monstre venu de l'espace",
      description: '',
      level: 'Hors-série',
      subject: 'Physique',
      duration: '25 min',
      image:
        'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1755435349/Trou_Noir_2_ytft06.jpg',
      rating: 0,
      concepts: [
        'Trou noir',
        "Disque d'acrétion",
        'Horizon des évènements',
        'Temps',
        'Espace',
      ],
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
    },
  ];

  const levels = ['Tous', 'Collège', 'Lycée', 'Post-bac', 'Hors-série'];

  const filteredStories = stories.filter((story) => {
    const matchesLevel =
      selectedLevel === 'Tous' || story.level === selectedLevel;
    const matchesSearch =
      story.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      story.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      story.subject.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesLevel && matchesSearch;
  });

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Collège':
        return 'bg-green-500/20 text-green-400';
      case 'Lycée':
        return 'bg-blue-500/20 text-blue-400';
      case 'Post-bac':
        return 'bg-purple-500/20 text-purple-400';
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
            <Book size={48} className="text-emerald-400 mr-4 glow-text" />
            <h1 className="text-4xl md:text-6xl font-bold text-slate-50">
              Histoires Pédagogiques
            </h1>
          </div>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            Rejoins Hermie la tortue dans ses aventures à la découverte du monde
            merveilleux des mathématiques et de la physique. Pas de grandes
            formules ou de calculs complexes, ces histoires vulgarisatrices te
            proposent une autre façon de comprendre le monde qui t'entoures.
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
              placeholder="Rechercher une histoire..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>

          {/* Level Filter */}
          <div className="flex items-center justify-center space-x-4 mb-4">
            <Filter size={20} className="text-slate-400" />
            <span className="text-slate-300 font-medium">Niveau :</span>
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {levels.map((level) => (
              <button
                key={level}
                onClick={() => setSelectedLevel(level)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedLevel === level
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/25'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-50 mb-2">
              {filteredStories.length} histoire
              {filteredStories.length > 1 ? 's' : ''} disponible
              {filteredStories.length > 1 ? 's' : ''}
            </h2>
            {selectedLevel !== 'Tous' && (
              <p className="text-slate-400">Niveau : {selectedLevel}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStories.map((story, index) => (
              <div
                key={story.id}
                className={`glass-card overflow-hidden hover:scale-105 transition-all duration-300 group ${
                  story.bgColor
                } border-l-4 border-emerald-400 ${
                  story.comingSoon ? 'opacity-75' : ''
                }`}
              >
                {/* Story Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${story.color} opacity-20 group-hover:opacity-30 transition-opacity`}
                  ></div>
                  <div className="absolute top-4 left-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(
                        story.level
                      )}`}
                    >
                      {story.level}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-slate-900/50 text-white">
                      {story.subject}
                    </span>
                  </div>
                  {story.rating > 0 && (
                    <div className="absolute bottom-4 right-4 flex items-center space-x-1 bg-slate-900/50 px-2 py-1 rounded-full">
                      <Star size={12} className="text-yellow-400" />
                      <span className="text-white text-xs">{story.rating}</span>
                    </div>
                  )}
                  {story.comingSoon && (
                    <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center">
                      <span className="text-white font-medium">
                        Bientôt disponible
                      </span>
                    </div>
                  )}
                </div>

                {/* Story Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-slate-50 group-hover:text-emerald-400 transition-colors">
                      {story.title}
                    </h3>
                    <div className="flex items-center text-sm text-slate-500">
                      <Clock size={14} className="mr-1" />
                      {story.duration}
                    </div>
                  </div>

                  <p className="text-slate-400 mb-4 text-sm line-clamp-3">
                    {story.description}
                  </p>

                  {/* Concepts */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-slate-300 mb-2">
                      Concepts abordés / Mots clés :
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {story.concepts
                        .slice(0, 3)
                        .map((concept, conceptIndex) => (
                          <span
                            key={conceptIndex}
                            className="px-2 py-1 bg-slate-700/50 text-slate-400 text-xs rounded-full"
                          >
                            {concept}
                          </span>
                        ))}
                      {story.concepts.length > 3 && (
                        <span className="px-2 py-1 bg-slate-700/50 text-slate-400 text-xs rounded-full">
                          +{story.concepts.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Button */}
                  {story.comingSoon ? (
                    <button
                      disabled
                      className="w-full bg-slate-600 text-slate-400 py-2 px-4 rounded-lg cursor-not-allowed text-sm font-medium"
                    >
                      Bientôt disponible
                    </button>
                  ) : (
                    <Link
                      to={`/stories/${story.id}`}
                      className={`w-full bg-gradient-to-r ${story.color} text-white py-2 px-4 rounded-lg hover:opacity-90 transition-all duration-300 transform hover:scale-105 text-sm font-medium flex items-center justify-center space-x-2`}
                    >
                      <BookOpen size={16} />
                      <span>Lire l'histoire</span>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredStories.length === 0 && (
            <div className="text-center py-12">
              <div className="text-slate-400 text-lg mb-4">
                Aucune histoire trouvée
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
            Statistiques des Histoires
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="glass-card p-6 bg-emerald-500/10 border-l-4 border-emerald-400">
              <div className="text-3xl font-bold text-emerald-400 mb-2 glow-text">
                1
              </div>
              <div className="text-slate-400">Histoire disponible</div>
            </div>
            <div className="glass-card p-6 bg-blue-500/10 border-l-4 border-blue-400">
              <div className="text-3xl font-bold text-blue-400 mb-2 glow-text">
                3
              </div>
              <div className="text-slate-400">Niveaux couverts</div>
            </div>
            <div className="glass-card p-6 bg-purple-500/10 border-l-4 border-purple-400">
              <div className="text-3xl font-bold text-purple-400 mb-2 glow-text">
                15
              </div>
              <div className="text-slate-400">Minutes de lecture</div>
            </div>
            <div className="glass-card p-6 bg-orange-500/10 border-l-4 border-orange-400">
              <div className="text-3xl font-bold text-orange-400 mb-2 glow-text">
                2
              </div>
              <div className="text-slate-400">Histoires en préparation</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Stories;
