import React from 'react';
import {
  User,
  Mail,
  MapPin,
  Calendar,
  BookOpen,
  Award,
  Coffee,
  Heart,
  Github,
  Linkedin,
  Star,
  Sparkles,
} from 'lucide-react';

const About: React.FC = () => {
  const skills = [
    { name: 'Mathématiques', level: 95, color: 'from-blue-500 to-cyan-500' },
    { name: 'Physique', level: 90, color: 'from-green-500 to-emerald-500' },
    { name: 'Programmation', level: 85, color: 'from-purple-500 to-pink-500' },
    { name: 'Automatique', level: 80, color: 'from-orange-500 to-red-500' },
    { name: 'Simulation', level: 75, color: 'from-indigo-500 to-purple-500' },
    { name: 'Pédagogie', level: 88, color: 'from-teal-500 to-cyan-500' },
  ];

  const timeline = [
    {
      year: '2025',
      title: "Lancement de l'Espace Académique",
      description:
        'Création de cette plateforme immersive pour partager mes connaissances et outils pédagogiques',
      icon: Sparkles,
      color: 'from-cyan-500 to-blue-500',
    },
    {
      year: '2024',
      title: "Projets d'IA en Ingénierie",
      description:
        "Application de l'intelligence artificielle à l'analyse prédictive et à l'optimisation",
      icon: Star,
      color: 'from-purple-500 to-pink-500',
    },
    {
      year: '2023',
      title: 'Spécialisation en Automatique',
      description:
        "Focus sur les systèmes de contrôle, l'optimisation et la robotique collaborative",
      icon: Award,
      color: 'from-green-500 to-emerald-500',
    },
    {
      year: '2022',
      title: 'Début de la Recherche',
      description:
        "Premiers travaux en simulation numérique, CFD et développement d'outils",
      icon: BookOpen,
      color: 'from-orange-500 to-red-500',
    },
  ];

  const values = [
    {
      icon: BookOpen,
      title: 'Apprentissage Continu',
      description:
        "La curiosité et la soif d'apprendre sont au cœur de ma démarche. Chaque jour apporte de nouvelles découvertes.",
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Heart,
      title: 'Partage des Connaissances',
      description:
        'Rendre accessible les concepts complexes à travers des outils pédagogiques innovants et interactifs.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Award,
      title: 'Excellence Technique',
      description:
        'Recherche constante de la précision et de la qualité dans chaque projet et chaque réalisation.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Coffee,
      title: 'Innovation Pratique',
      description:
        "Développer des solutions concrètes aux défis de l'ingénierie moderne et de l'enseignement.",
      color: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <div className="min-h-screen cosmic-bg">
      {/* Header */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <User size={48} className="text-teal-400 mr-4 glow-text" />
            <h1 className="text-4xl md:text-6xl font-bold text-slate-50">
              À propos
            </h1>
          </div>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            Découvre mon parcours, mes motivations et mes valeurs.
          </p>
        </div>
      </section>

      {/* Profile Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Profile Info */}
            <div className="lg:col-span-1">
              <div className="glass-card p-8 text-center bg-teal-500/10 border-l-4 border-teal-400">
                <div className="w-32 h-32 bg-gradient-to-br from-teal-400 to-cyan-600 rounded-full mx-auto mb-6 flex items-center justify-center relative overflow-hidden">
                  <User size={64} className="text-white" />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20"></div>
                </div>
                <h2 className="text-2xl font-bold text-slate-50 mb-2">
                  Pierre Segarra
                </h2>
                <p className="text-slate-400 mb-6">
                  Étudiant en deuxième année de cycle ingénieur
                </p>
                <div className="space-y-3 text-left">
                  <div className="flex items-center text-slate-400">
                    <Mail size={16} className="mr-3 text-teal-400" />
                    <span>p.segarra14@gmail.com</span>
                  </div>
                  <div className="flex items-center text-slate-400">
                    <MapPin size={16} className="mr-3 text-teal-400" />
                    <span>France</span>
                  </div>
                  <div className="flex items-center text-slate-400">
                    <Calendar size={16} className="mr-3 text-teal-400" />
                    <span>Disponible pour projets</span>
                  </div>
                </div>
                <div className="flex justify-center space-x-4 mt-6">
                  <a
                    href="#"
                    className="text-slate-400 hover:text-teal-400 transition-colors"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-teal-400 transition-colors"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href="mailto:contact@example.com"
                    className="text-slate-400 hover:text-teal-400 transition-colors"
                  >
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </div>

            {/* About Content */}
            <div className="lg:col-span-2">
              <div className="glass-card p-8">
                <h3 className="text-2xl font-bold text-slate-50 mb-6 flex items-center">
                  <Sparkles size={24} className="text-teal-400 mr-2" />
                  Ma Démarche
                </h3>
                <div className="space-y-4 text-slate-300 leading-relaxed">
                  <p>
                    Ce site est né d’un besoin simple mais profond : partager ce
                    que j’apprends, ce que je conçois, et ce qui m’enthousiasme.
                  </p>
                  <p>
                    En tant qu’étudiant passionné par les sciences et
                    l’ingénierie, j’ai toujours aimé explorer des sujets
                    complexes – abstraits parfois, très abstraits même – les
                    comprendre en profondeur, puis les rendre accessibles, à mes
                    camarades comme à moi-même.
                  </p>
                  <p>
                    Ce site n’a pas pour vocation d’être un cours officiel ou
                    une vérité figée. C’est un espace personnel d’apprentissage
                    et de partage, basé sur mon propre travail, mes réflexions,
                    mes projets au cours de mes années d’études. Il peut
                    contenir des imprécisions ou des erreurs, que je
                    m’efforcerai de corriger au fil du temps. J’y intègre ce que
                    j’aurais aimé avoir durant mes études.
                  </p>
                  <p>
                    Vous y trouverez une grande variété de contenus : des cours
                    structurés, des outils interactifs, des modélisations, des
                    projets d’ingénierie, … Si vous constaté un sujet ou un
                    exemple récurent – le vélo – c’est parfaitement normal, il
                    s’agit d’une autre de mes passions.
                  </p>
                  <p>
                    J’espère que ce site pourra être pour d’autres ce qu’il est
                    pour moi : un terrain d’expérimentation, un lieu de
                    curiosité, une invitation à construire, à explorer, à
                    comprendre.
                  </p>
                  <p>
                    Si cela peut vous donner envie de découvrir ou approfondir
                    un concept, de vous lancer dans un projet, ou simplement de
                    regarder les sciences avec un œil un peu plus curieux, alors
                    l’objectif sera atteint.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-50 mb-12">
            Compétences & Expertises
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="glass-card p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-lg font-semibold text-slate-50">
                    {skill.name}
                  </h3>
                  <span className="text-sm text-slate-400">{skill.level}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-3 rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 relative`}
                    style={{ width: `${skill.level}%` }}
                  >
                    <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Timeline
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-50 mb-12">
            Parcours & Réalisations
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-teal-400 to-cyan-600"></div>
            <div className="space-y-12">
              {timeline.map((item, index) => {
                const Icon = item.icon;
                const isEven = index % 2 === 0;
                return (
                  <div
                    key={index}
                    className={`flex items-center ${
                      isEven ? 'flex-row' : 'flex-row-reverse'
                    }`}
                  >
                    <div
                      className={`w-1/2 ${
                        isEven ? 'pr-8 text-right' : 'pl-8 text-left'
                      }`}
                    >
                      <div className="glass-card p-6 hover:scale-105 transition-all duration-300">
                        <div
                          className={`text-lg font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-2`}
                        >
                          {item.year}
                        </div>
                        <h3 className="text-xl font-semibold text-slate-50 mb-2 flex items-center">
                          {isEven ? (
                            <>
                              <span>{item.title}</span>
                              <Icon size={20} className="ml-2 text-teal-400" />
                            </>
                          ) : (
                            <>
                              <Icon size={20} className="mr-2 text-teal-400" />
                              <span>{item.title}</span>
                            </>
                          )}
                        </h3>
                        <p className="text-slate-400">{item.description}</p>
                      </div>
                    </div>
                    <div
                      className={`w-6 h-6 bg-gradient-to-r ${item.color} rounded-full border-4 border-slate-900 shadow-lg z-10 flex items-center justify-center`}
                    >
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <div className="w-1/2"></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section> */}

      {/* Values
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-50 mb-12">
            Mes Valeurs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="glass-card p-6 text-center hover:scale-105 transition-all duration-300 group"
                >
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-50 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section> */}

      {/* Contact CTA
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-card p-12 bg-teal-500/10 border-l-4 border-teal-400">
            <h2 className="text-3xl font-bold text-slate-50 mb-6">
              Restons en Contact
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Vous avez des questions, des suggestions ou souhaitez collaborer
              sur un projet ? N'hésitez pas à me contacter ! Je suis toujours
              ouvert aux échanges et aux nouvelles opportunités.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:contact@example.com" className="btn-primary">
                <Mail size={20} className="mr-2" />
                Envoyer un email
              </a>
              <a href="/tools" className="btn-secondary">
                Découvrir mes outils
              </a>
            </div>
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default About;
