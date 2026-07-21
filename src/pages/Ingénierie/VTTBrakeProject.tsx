import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import LaTeX from '../../components/LaTeX';
import {
  ArrowLeft,
  Download,
  Wrench,
  Zap,
  Settings,
  FileText,
  Image,
  Video,
  Github,
  ExternalLink,
  Calendar,
  Users,
  Target,
  CheckCircle,
} from 'lucide-react';

const VTTBrakeProject: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('');

  const sections = [
    {
      id: 'contexte',
      title: '1. Contexte et problématique',
      subsections: ['Préambule', 'Situation', 'Logiciels'],
    },
    {
      id: 'conception',
      title: '2. Conception du système',
      subsections: [
        'Architecture générale',
        'Choix technologiques',
        'Modélisation',
      ],
    },
    {
      id: 'electronique',
      title: '3. Développement électronique',
      subsections: [
        'Circuit de puissance',
        'Contrôle Arduino',
        'Interface utilisateur',
      ],
    },
    {
      id: 'mecanique',
      title: '4. Réalisation mécanique',
      subsections: ['Usinage des pièces', 'Assemblage', 'Tests mécaniques'],
    },
    {
      id: 'tests',
      title: '5. Tests et validation',
      subsections: ['Protocole de test', 'Résultats', 'Optimisations'],
    },
    {
      id: 'resultats',
      title: '6. Résultats et perspectives',
      subsections: [
        'Performance finale',
        'Améliorations possibles',
        'Applications',
      ],
    },
  ];

  const specifications = [
    { label: 'Puissance de freinage', value: '150W max', icon: Zap },
    { label: "Tension d'alimentation", value: '12V DC', icon: Settings },
    { label: 'Temps de réponse', value: '< 50ms', icon: Target },
    { label: 'Poids total', value: '2.3 kg', icon: Wrench },
  ];

  const technologies = [
    {
      name: 'Arduino Uno',
      category: 'Microcontrôleur',
      color: 'bg-blue-500/20 text-blue-400',
    },
    {
      name: 'Solidworks',
      category: 'CAO',
      color: 'bg-green-500/20 text-green-400',
    },
    {
      name: 'Altium Designer',
      category: 'PCB',
      color: 'bg-purple-500/20 text-purple-400',
    },
    {
      name: 'C++',
      category: 'Programmation',
      color: 'bg-orange-500/20 text-orange-400',
    },
    {
      name: 'MOSFET IRF540',
      category: 'Électronique',
      color: 'bg-red-500/20 text-red-400',
    },
    {
      name: 'Capteur Hall',
      category: 'Mesure',
      color: 'bg-cyan-500/20 text-cyan-400',
    },
  ];

  const documents = [
    {
      title: 'Rapport technique complet',
      type: 'PDF',
      size: '45 pages',
      description: 'Documentation complète du projet',
    },
    {
      title: 'Schémas électroniques',
      type: 'PDF',
      size: '12 pages',
      description: 'Circuits et PCB détaillés',
    },
    {
      title: 'Plans mécaniques',
      type: 'PDF',
      size: '8 pages',
      description: 'Dessins techniques des pièces',
    },
    {
      title: 'Code source Arduino',
      type: 'ZIP',
      size: '2.5 MB',
      description: 'Programme complet avec commentaires',
    },
    {
      title: 'Vidéo de démonstration',
      type: 'MP4',
      size: '125 MB',
      description: 'Test en conditions réelles',
    },
    {
      title: 'Présentation PowerPoint',
      type: 'PPTX',
      size: '18 MB',
      description: 'Soutenance du projet',
    },
  ];

  const milestones = [
    { date: 'Sept 2024', title: 'Analyse du besoin', status: 'completed' },
    { date: 'Oct 2024', title: 'Conception électronique', status: 'completed' },
    { date: 'Nov 2024', title: 'Prototypage', status: 'completed' },
    { date: 'Déc 2024', title: 'Tests et validation', status: 'completed' },
    { date: 'Jan 2025', title: 'Optimisations finales', status: 'completed' },
  ];

  return (
    <div className="min-h-screen cosmic-bg">
      {/* Header */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-700/50">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/engineering"
            className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Retour à "Ingénierie"
          </Link>

          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-50 mb-4">
              A l'assaut de la montagne
            </h1>
            <h2 className="text-2xl md:text-5xl font-bold text-slate-50 mb-4">
              Frein Électromagnétique pour VTT Enfant
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Conception et dimensionnement d'un système de freinage
              électromagnétique innovant, progressif et sécurisé pour vélos
              d'enfants.
            </p>

            {/* Badges du projet */}
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                Terminé
              </span>
              <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">
                Mécatronique
              </span>
              <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm">
                Innovation
              </span>
              <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-sm">
                Sécurité
              </span>
            </div>
            <br />

            <div className="mb-6">
              <img
                src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752573389/Photo_Titre_nmnyet.png"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sommaire et infos projet */}
          <div className="lg:col-span-1 space-y-6">
            {/* Sommaire */}
            <div className="glass-card p-6 sticky top-8">
              <h2 className="text-xl font-bold text-slate-50 mb-4 flex items-center">
                <Wrench size={20} className="mr-2 text-purple-400" />
                Sommaire
              </h2>
              <nav className="space-y-2">
                {sections.map((section) => (
                  <div key={section.id}>
                    <button
                      onClick={() =>
                        setActiveSection(
                          activeSection === section.id ? '' : section.id
                        )
                      }
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-700/30 transition-colors"
                    >
                      <span className="text-slate-300 text-sm font-medium">
                        {section.title}
                      </span>
                    </button>
                    {activeSection === section.id && (
                      <div className="ml-4 mt-2 space-y-1">
                        {section.subsections.map((sub, index) => (
                          <a
                            key={index}
                            href={`#${section.id}-${index}`}
                            className="block px-2 py-1 text-xs text-slate-400 hover:text-purple-400 transition-colors"
                          >
                            {sub}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </div>

            {/* Spécifications techniques */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-bold text-slate-50 mb-4">
                Spécifications
              </h3>
              <div className="space-y-3">
                {specifications.map((spec, index) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-2">
                        <Icon size={16} className="text-purple-400" />
                        <span className="text-sm text-slate-300">
                          {spec.label}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-slate-200">
                        {spec.value}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Timeline */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-bold text-slate-50 mb-4">Timeline</h3>
              <div className="space-y-3">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle size={16} className="text-green-400" />
                    <div>
                      <div className="text-sm font-medium text-slate-200">
                        {milestone.title}
                      </div>
                      <div className="text-xs text-slate-400">
                        {milestone.date}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contenu principal */}
          <div className="lg:col-span-3">
            {/* Vue d'ensemble */}
            <section className="glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                Vue d'ensemble du projet
              </h2>

              {/* Image principale */}
              <div className="mb-6">
                <img
                  src="https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="VTT enfant avec système de freinage électromagnétique"
                  className="w-full h-64 object-cover rounded-lg"
                />
                <p className="text-sm text-slate-400 mt-2 text-center italic">
                  Prototype final du système de freinage électromagnétique
                  installé sur VTT enfant
                </p>
              </div>

              <div className="prose prose-invert max-w-none">
                <p className="text-slate-300 leading-relaxed mb-4">
                  Ce projet innovant répond à un besoin spécifique : créer un
                  système de freinage progressif et sécurisé pour les vélos
                  d'enfants. Contrairement aux freins traditionnels qui peuvent
                  être brutaux ou difficiles à doser pour de jeunes
                  utilisateurs, notre solution électromagnétique offre un
                  contrôle précis et adaptatif.
                </p>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Le système combine électronique de puissance, contrôle
                  intelligent et mécanique de précision pour créer une
                  expérience de freinage unique, à la fois sûre et pédagogique.
                </p>

                {/* Technologies utilisées */}
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-slate-200 mb-4">
                    Technologies utilisées
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {technologies.map((tech, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-lg ${tech.color} border border-slate-600/30`}
                      >
                        <div className="font-medium text-sm">{tech.name}</div>
                        <div className="text-xs opacity-75">
                          {tech.category}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Section 1: Contexte */}
            <section id="contexte" className="glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                1. Contexte et problématique
              </h2>

              <div className="mb-6">
                <img
                  src="https://images.pexels.com/photos/1104014/pexels-photo-1104014.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Enfant apprenant à faire du vélo"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <p className="text-sm text-slate-400 mt-2 text-center italic">
                  L'apprentissage du vélo : un défi de sécurité et de
                  progressivité
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Préambule
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    N’avez-vous jamais été terrifié de voir un enfant ou même
                    votre enfant, fière sur son beau vélo, mais n’ayant pas
                    conscience du danger ? Une pente un peu trop raide, une
                    chute soudaine ou encore un véhicule passant très proche.
                    Autant de dangers pour lesquels vous souhaiteriez protéger
                    les enfants. La protection des enfants est la priorité de
                    tous les parents, dans un monde compliqué, pressé où les
                    distractions sont nombreuses. Et si vous pouviez agir sur
                    leur sécurité, à distance et en toute confiance ? C’est
                    l’enjeu du projet Minibrake.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Ce projet consiste en le développement d’un frein d’urgence
                    automatique. Ce frein électromagnétique peut être monté et
                    démonté facilement sur n’importe quel vélo pour enfant. Il
                    se déclenche à partir d’une certaine vitesse et peut
                    également être activé à distance par Bluetooth à l’aide
                    d’une télécommande.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      Problèmes identifiés :
                    </h4>
                    <ul className="space-y-2 text-slate-300 text-sm">
                      <li>
                        • Freins traditionnels trop brutaux pour les enfants
                      </li>
                      <li>• Difficulté de dosage de la force de freinage</li>
                      <li>• Risque de chute par blocage des roues</li>
                    </ul>
                  </div>

                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                    <h4 className="font-medium text-green-300 mb-2">
                      Solution proposée :
                    </h4>
                    <p className="text-slate-300 text-sm">
                      Un système de freinage électromagnétique permettant un
                      contrôle précis, progressif et adaptatif de la force de
                      freinage.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Situation
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Le projet Minibrake a été lancé il y a plusieurs années sur
                    la plate-forme de financement participatif Indiegogo.
                    Malheureusement, les fonds récoltés n’ont pas été suffisant
                    (6 000$ récoltés sur 75 000$ nécessaires).
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Or, une nouvelle idée peut redonner vie au projet ;
                    développer le concept initié par le projet Minibrake sur des
                    VTT de descente destinés à l’initiation de la descente en
                    VTT pour les jeunes enfants. En effet, cette discipline est
                    difficilement accessible à un public jeune. Les descentes
                    sont raides, la prise de vitesse est rapide et les pistes
                    contiennent souvent beaucoup d’obstacles comme des rochers,
                    du sable, des arbres, …, une chute est par conséquent très
                    vite arrivée. C’est pour ces raisons que le projet a séduit
                    un sponsor souhaitant investir dans le projet. Afin de le
                    concrétiser, il faut lui fournir un POC (Proof Of Concept).
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Le prédimensionnement du mécanisme devra contenir les
                    éléments suivants :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • Etudier les situations qui présentent un risque de
                        basculement
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Déterminer l’énergie en jeu lors du freinage
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Déterminer la force normale à appliquer sur les patins
                        du frein d’urgence
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Valider une méthode de détermination du coefficient de
                        frottement des patins
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Proposer un schéma cinématique de la commande du frein
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Dimensionner l’électro-aimant qui actionnera le frein
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Modélisation 3D du mécanisme de frein
                      </li>
                      <li style={{ textIndent: '2em' }}>• Schéma électrique</li>
                      <li style={{ textIndent: '2em' }}>
                        • Dimensionnement d’une batterie
                      </li>
                    </ul>
                  </p>

                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                    <h4 className="font-medium text-green-300 mb-2">
                      Origine du projet :
                    </h4>
                    <p className="text-slate-300 text-sm">
                      Le sujet m’a été proposé durant ma deuxième année de
                      classe préparatoire et portait sur la mécanique et
                      l’électromagnétisme. Alliant mécanique et VTT, il avait
                      tout pour me plaire. J’ai donc choisi de reprendre le
                      sujet initial — avec son contexte et ses contraintes —
                      afin de l’approfondir et d’aller au-delà de ce qui avait
                      été proposé au départ.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Logiciels
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Lors de cette étude, un certain nombre de logiciels ont été
                    utilisés. Voici une présentation rapide des différents
                    logiciels, ainsi que de leur rôle dans cette étude.
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • Pack Office : Excel est un logiciel très largement
                        utilisé dans de nombreux secteurs, du fait de sa
                        simplicité, son accessibilité et sa puissance. Il permet
                        de créer des tableurs gérant une grande quantité de
                        donnée et de types variés. Il propose également une
                        large gamme d’outils et de fonctions. Excel a permis
                        dans cette étude de réaliser des calculs longs,
                        redondant et prenant en considération beaucoup de
                        données d’entrées, comme le calcul du centre d’inertie
                        du cycliste. Les calculs se font automatiquement
                        lorsqu’une ou plusieurs données d’entrées sont
                        modifiées.
                        <img
                          src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752582607/Logo_Office_v97l0u.png"
                          className="w-[30%] h-auto object-cover rounded-lg mx-auto"
                        />
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Tracker : Tracker est un logiciel de pointage et
                        d’analyse vidéo. Il permet l’étude de vidéo image par
                        image. Grâce à ses fonctions, il est possible notamment
                        de tracer le graphique de la position, de la vitesse et
                        le l’accélération d’un point. Cet outil nous a été utile
                        pour la détermination du coefficient de frottement
                        dynamique du patin sur la roue.
                        <img
                          src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752582633/Logo_Tracker_mwzfjw.png"
                          className="w-[30%] h-auto object-cover rounded-lg mx-auto"
                        />
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Gimp : Gimp est un logiciel d’analyse photo. Ce
                        logiciel est utile pour calculer des distances, des
                        surfaces ou des volumes d’objets à partir d’une photo
                        par contage des pixels. La précision dépend également du
                        format de la photo. Il peut être utlisé par exemple pour
                        calculer la surface de contact avec l’air d’un objet ou
                        d’une personne, comme le cycliste sur son vélo en
                        fonction de sa position.
                        <img
                          src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752582621/Logo_Gimp_fcp8a4.png"
                          className="w-[30%] h-auto object-cover rounded-lg mx-auto"
                        />
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Fusion 360 : Fusion 360 est un logiciel de CAO –
                        Conception Assistée par Ordinateur. Il permet de
                        modéliser en 3 dimensions des systèmes mécaniques
                        complexes, ainsi que de simuler les liaisons et les
                        actions mécaniques entre les différentes pièces du
                        mécanisme. Il est également possible de choisir les
                        matériaux de chaque pièce, simuler les efforts internes
                        et externes, exporter la conception sous un format
                        d’impression 3D, …. Nous avons pu modéliser le prototype
                        du mécanisme de frein et simuler son contact avec la
                        roue du vélo, afin de valider le système et définir
                        concrètement les différentes contraintes géométriques.
                        <img
                          src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752582616/Logo_Fusion_360_ly7pt8.png"
                          className="w-[30%] h-auto object-cover rounded-lg mx-auto"
                        />
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Tinkercad : Tinkercad est un logiciel de modélisation
                        3D de circuits électriques. Il propose une bibliothèque
                        variée de composants électroniques paramétrables. Il
                        permet de pouvoir assembler des circuits électroniques
                        et de simuler leur fonctionnement sans disposer du
                        matériel ou prendre le risque de l’endommager.
                        <img
                          src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752582627/Logo_Tinkercard_vkclfv.png"
                          className="w-[30%] h-auto object-cover rounded-lg mx-auto"
                        />
                      </li>
                    </ul>
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Contraintes techniques
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
                      <h4 className="font-medium text-orange-300 mb-2">
                        Sécurité
                      </h4>
                      <ul className="text-slate-300 text-sm space-y-1">
                        <li>• Système fail-safe</li>
                        <li>• Protection contre la surchauffe</li>
                        <li>• Freinage d'urgence mécanique</li>
                      </ul>
                    </div>
                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                      <h4 className="font-medium text-blue-300 mb-2">
                        Performance
                      </h4>
                      <ul className="text-slate-300 text-sm space-y-1">
                        <li>• Temps de réponse &lt; 50ms</li>
                        <li>• Autonomie &gt; 2h d'utilisation</li>
                        <li>• Résistance aux intempéries</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: CdCF */}
            <section id="contexte" className="glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                2. Cahier des charges fonctionnel
              </h2>

              <div className="mb-6">
                <img
                  src="https://images.pexels.com/photos/1104014/pexels-photo-1104014.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Enfant apprenant à faire du vélo"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <p className="text-sm text-slate-400 mt-2 text-center italic">
                  L'apprentissage du vélo : un défi de sécurité et de
                  progressivité
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Fonctions et Contraintes
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Le mécanisme de frein d’urgence a pour fonction de freiner
                    ou non le vélo en agissant sur la roue dans des conditions
                    précisent. Il converti l’énergie cinétique du vélo en
                    énergie calorifique – chaleur. Or, il doit également
                    répondre à d’autres fonctions. Il ne doit pas mettre en
                    danger l’utilisateur, respecter les normes européennes, être
                    facile d’utilisation, abordable, résistant, écologique, …
                    Toutes ces fonctions sont déterminées à partir de l’analyse
                    fonctionnelle du frein d’urgence.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Le frein d’urgence électromagnétique, est un système
                    mécanique et électrique. L’ensemble de ses composants est
                    l’ensemble {'{frein}'}. On distinguera la roue arrière,
                    appelé « roue » du reste du vélo.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      Diagramme des interacteurs :
                    </h4>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752821958/Frein_%C3%89lectromagn%C3%A9tique_d_Urgence_1_ad87u5.png"
                      className="w-[100%] h-zoom object-cover rounded-lg mx-auto"
                    />
                    <ul className="space-y-2 text-slate-300 text-sm">
                      <li style={{ textIndent: '2em' }}>
                        • FS1 : Le frein permet à l’utilisateur de freiner la
                        roue ou la maintenir immobile en agissant sur les
                        patins.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • FS2 : Le frein ne doit pas faire basculer
                        l’utilisateur par-dessus le vélo.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • FS3 : Le frein doit respecter les normes européennes.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • FS4 : Le frein doit respecter l’environnement.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • FS5 : Le frein doit être adapté à des milieux et des
                        terrains variés.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • FS6 : Le frein doit s’intégrer au vélo.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • FS7 : Le frein doit être autonome en énergie.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • FS8 : Le frein doit avoir un coût abordable.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • FS9 : Le frein doit être facilement et rapidement
                        montable et démontable.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • FS10 : Le frein doit pouvoir être commandé à distance.
                      </li>
                    </ul>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    L’utilisateur est le cycliste. Il n’agit pas directement sur
                    le frein. Dans le cas de la commande du frein à distance,
                    l’utilisateur est aussi la personne exécutant cette
                    commande. La télécommande peut également être un smartphone
                    pouvant servir pour le calibrage du frein.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      Caractérisation des fonctions de service :
                    </h4>
                    <ul className="space-y-2 text-slate-300 text-sm">
                      <li style={{ textIndent: '2em' }}>
                        • FS1 : Le frein permet à l’utilisateur de freiner la
                        roue ou la maintenir immobile en agissant sur les
                        patins.
                        <table className="table-auto border-collapse border border-gray-400 mx-auto mt-6">
                          <thead>
                            <tr>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Qualification
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Critère
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Niveau
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td
                                className="border border-gray-400 px-4 py-2"
                                rowSpan={2}
                              >
                                Limites du système
                              </td>
                              <td className="border border-gray-400 px-4 py-2">
                                Masse du système {'{vélo+utilisateur}'} (
                                <LaTeX>{'kg'}</LaTeX>)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'<100'}</LaTeX>
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Pente maximale (°)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'<30'}</LaTeX>
                              </td>
                            </tr>
                            <tr>
                              <td
                                className="border border-gray-400 px-4 py-2"
                                rowSpan={2}
                              >
                                Capacité de freinage
                              </td>
                              <td className="border border-gray-400 px-4 py-2">
                                Force normale pressante des patins F (
                                <LaTeX>{'N'}</LaTeX>)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'500<F<600'}</LaTeX>
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Coefficient de frottement dynamique{' '}
                                <LaTeX>{'μ'}</LaTeX>
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'0.3<μ<0.5'}</LaTeX>
                              </td>
                            </tr>
                            <tr>
                              <td
                                className="border border-gray-400 px-4 py-2"
                                rowSpan={3}
                              >
                                Conditions de freinage
                              </td>
                              <td className="border border-gray-400 px-4 py-2">
                                Vitesse limite de déclenchement (
                                <LaTeX>{'km.h^{-1}'}</LaTeX>)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'13'}</LaTeX>
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Distance d’arrêt (<LaTeX>{'m'}</LaTeX>)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'<3'}</LaTeX>
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Temps d’arrêt (<LaTeX>{'s'}</LaTeX>)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'<1.5'}</LaTeX>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • FS2 : Le frein ne doit pas faire basculer
                        l’utilisateur par-dessus le vélo.
                        <table className="table-auto border-collapse border border-gray-400 mx-auto mt-6">
                          <thead>
                            <tr>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Qualification
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Critère
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Niveau
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td
                                className="border border-gray-400 px-4 py-2"
                                rowSpan={2}
                              >
                                Ergonomie/sécurité
                              </td>
                              <td className="border border-gray-400 px-4 py-2">
                                Taille de l’enfant (<LaTeX>{'cm'}</LaTeX>)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'140'}</LaTeX>
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Position
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                Abaissement du tronc supérieur
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Condition de basculement
                              </td>
                              <td className="border border-gray-400 px-4 py-2">
                                Accélération limite (<LaTeX>{'m.s^{-2}'}</LaTeX>
                                )
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'>-3.5'}</LaTeX>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • FS3 : Le frein doit respecter les normes européennes.
                        <table className="table-auto border-collapse border border-gray-400 mx-auto mt-6">
                          <thead>
                            <tr>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Qualification
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Critère
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Niveau
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td
                                className="border border-gray-400 px-4 py-2"
                                rowSpan={2}
                              >
                                Danger de l’électricité pour le corps humain
                              </td>
                              <td className="border border-gray-400 px-4 py-2">
                                Tension embarquée (<LaTeX>{'V'}</LaTeX>)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'<120'}</LaTeX> CC <br />
                                <LaTeX>{'<50'}</LaTeX> AC
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Courant embarqué (<LaTeX>{'A'}</LaTeX>)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'<1'}</LaTeX>
                              </td>
                            </tr>
                            <tr>
                              <td
                                className="border border-gray-400 px-4 py-2"
                                rowSpan={2}
                              >
                                Canalisation des lignes de champ magnétique
                              </td>
                              <td className="border border-gray-400 px-4 py-2">
                                Perméabilité magnétique du matériau (
                                <LaTeX>{'N.A^{-2}'}</LaTeX>)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'<4000'}</LaTeX>
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Taille du noyau (<LaTeX>{'cm'}</LaTeX>)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'<5'}</LaTeX>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • FS4 : Le frein doit respecter l’environnement.
                        <table className="table-auto border-collapse border border-gray-400 mx-auto mt-6">
                          <thead>
                            <tr>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Qualification
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Critère
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Niveau
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td
                                className="border border-gray-400 px-4 py-2"
                                rowSpan={2}
                              >
                                Utilisation de matériaux écologiques
                              </td>
                              <td className="border border-gray-400 px-4 py-2">
                                Matériaux recyclés (%)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center"></td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Recyclabilité (%)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center"></td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Pollution
                              </td>
                              <td className="border border-gray-400 px-4 py-2">
                                Empreinte carbone
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center"></td>
                            </tr>
                          </tbody>
                        </table>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • FS5 : Le frein doit être adapté à des milieux et des
                        terrains variés.
                        <table className="table-auto border-collapse border border-gray-400 mx-auto mt-6">
                          <thead>
                            <tr>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Qualification
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Critère
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Niveau
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td
                                className="border border-gray-400 px-4 py-2"
                                rowSpan={3}
                              >
                                Adaptabilité d'une roue sur terrain meuble
                              </td>
                              <td className="border border-gray-400 px-4 py-2">
                                Pression au sol pour l’adhérence (
                                <LaTeX>{'N.{mm}^{-2}'}</LaTeX>)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'<300'}</LaTeX>
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Largeur du pneu (<LaTeX>{'pouce'}</LaTeX>)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'2.5'}</LaTeX>
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Taille de la roue (<LaTeX>{'pouce'}</LaTeX>)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'[24 ; 26 ; 27.5 ; 29]'}</LaTeX>
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Résistance à l’eau
                              </td>
                              <td className="border border-gray-400 px-4 py-2">
                                Perméabilité (%)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'100'}</LaTeX>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • FS6 : Le frein doit s’intégrer au vélo.
                        <table className="table-auto border-collapse border border-gray-400 mx-auto mt-6">
                          <thead>
                            <tr>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Qualification
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Critère
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Niveau
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Dimensions
                              </td>
                              <td className="border border-gray-400 px-4 py-2">
                                Longueur/largeur/hauteur (<LaTeX>{'cm'}</LaTeX>)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'<10'}</LaTeX>
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Fixation
                              </td>
                              <td className="border border-gray-400 px-4 py-2">
                                Mâchoire sur cadre, serrage à la main
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center"></td>
                            </tr>
                          </tbody>
                        </table>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • FS7 : Le frein doit être autonome en énergie.
                        <table className="table-auto border-collapse border border-gray-400 mx-auto mt-6">
                          <thead>
                            <tr>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Qualification
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Critère
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Niveau
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Autonomie
                              </td>
                              <td className="border border-gray-400 px-4 py-2">
                                Durée (<LaTeX>{'heure'}</LaTeX>)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'>4'}</LaTeX>
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Rechargeable
                              </td>
                              <td className="border border-gray-400 px-4 py-2">
                                Batterie prise secteur
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center"></td>
                            </tr>
                          </tbody>
                        </table>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • FS8 : Le frein doit avoir un coût abordable.
                        <table className="table-auto border-collapse border border-gray-400 mx-auto mt-6">
                          <thead>
                            <tr>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Qualification
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Critère
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Niveau
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Achat
                              </td>
                              <td className="border border-gray-400 px-4 py-2">
                                Prix d’achat (€)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'<50'}</LaTeX>
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Maintenance
                              </td>
                              <td className="border border-gray-400 px-4 py-2"></td>
                              <td className="border border-gray-400 px-4 py-2 text-center"></td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Consommation
                              </td>
                              <td className="border border-gray-400 px-4 py-2"></td>
                              <td className="border border-gray-400 px-4 py-2 text-center"></td>
                            </tr>
                          </tbody>
                        </table>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • FS9 : Le frein doit être facilement et rapidement
                        montable et démontable.
                        <table className="table-auto border-collapse border border-gray-400 mx-auto mt-6">
                          <thead>
                            <tr>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Qualification
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Critère
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Niveau
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Installation
                              </td>
                              <td className="border border-gray-400 px-4 py-2">
                                Temps (<LaTeX>{'s'}</LaTeX>)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'<30'}</LaTeX>
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Désinstallation
                              </td>
                              <td className="border border-gray-400 px-4 py-2">
                                Temps (<LaTeX>{'s'}</LaTeX>)
                              </td>
                              <td className="border border-gray-400 px-4 py-2 text-center">
                                <LaTeX>{'<30'}</LaTeX>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • FS10 : Le frein doit pouvoir être commandé à distance.
                        <table className="table-auto border-collapse border border-gray-400 mx-auto mt-6">
                          <thead>
                            <tr>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Qualification
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Critère
                              </th>
                              <th className="border border-gray-400 px-4 py-2 text-center">
                                Niveau
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Télécommande
                              </td>
                              <td
                                className="border border-gray-400 px-4 py-2"
                                rowSpan={2}
                              >
                                Portée (<LaTeX>{'m'}</LaTeX>)
                              </td>
                              <td
                                className="border border-gray-400 px-4 py-2 text-center"
                                rowSpan={2}
                              >
                                <LaTeX>{'>500'}</LaTeX>
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-gray-400 px-4 py-2">
                                Téléphone
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 3: Conception */}
            <section id="conception" className="glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                3. Etude mécanique
              </h2>

              <div className="mb-6">
                <img
                  src="https://images.pexels.com/photos/159298/gears-cogs-machine-machinery-159298.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Conception mécanique du système"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <p className="text-sm text-slate-400 mt-2 text-center italic">
                  Architecture mécanique du système de freinage
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Hypothèses
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    L’usage de ce système est destiné à l’initiation de la
                    descente en VTT pour des enfants. L’étude portera donc sur
                    un VTT mécanique tout suspendu 24 pouces. Cette information
                    permettra par la suite à déterminer des critères comme la
                    position du centre d’inertie du vélo, sa masse, … ainsi que
                    les caractéristiques liées à l’enfant.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Hypothèses du système {'{vélo+enfant}'} :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • Les solides sont indéformables et homogènes
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Toutes les masses subissent la même accélération
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Les frottements de l’air sont négligés
                      </li>
                    </ul>
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    L’objet de ce document est le prédimensionnement du frein
                    d’urgence, afin de simplifier l’étude, nous supposerons
                    également que le terrain est homogène. Le terrain ne
                    présente pas d’aspérité ou d’obstacle et l’inclinaison de la
                    pente est constante.
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Caractéristiques du vélo
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Les dimensions du vélo utilisé dépendent de la taille de
                    l’utilisateur. Le vélo doit être adapté, car cela aura un
                    impact sur la position à adopter, sur l’équilibre, le
                    confort et la sécurité. Nous effectuerons le dimensionnement
                    du vélo en fonction de la taille de l’usager H.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Dans cette discipline, les recommandations sont :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • Utiliser un VTT tout suspendu : frein à disque
                        hydraulique, cintre droit, amortisseur à grand
                        débattement, monoplateau, pneu large, roues de 26, 27.5
                        ou 29 pouces, léger
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • La hauteur de selle (tube de selle + tige de selle)
                        soit d’environ 87.5% de l’entre jambe
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Le guidon doit se situer environ 3 cm plus bas que la
                        selle
                      </li>
                    </ul>
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Bien qu’il soit possible de changer la taille du cadre, un
                    enfant de moins de 1m40 ne peut pas utiliser ce genre de
                    vélo. Il devra utiliser un vélo plus petit (24 pouces ou
                    moins), mais qui sera moins adapté aux descentes plus
                    raides. La pente maximale dépendra donc également de H. Pour
                    la suite des calculs, nous prendront l’exemple du Orbea
                    Rallon X30.
                  </p>
                  <img
                    src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752821972/Fiche_Technique_V%C3%A9lo_sy4mdp.png"
                    className="w-[70%] h-auto object-cover rounded-lg mx-auto"
                  />
                  <br />
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On néglige la masse du système de transmission par rapport
                    au reste du système, on suppose donc que le vélo est
                    symétrique par rapport au plan <LaTeX>{'By_1z_1'}</LaTeX>
                    (le plan normal au sol). Ce qui nous permet de placer son
                    centre d’inertie sur le plan du vélo. Le centre d’inertie
                    d’un solide a pour propriété de toujours se situer sur l’axe
                    verticale passant par le point de fixation d’un solide en
                    suspension lorsqu’il est attaché en un unique point fixe.
                    Pour faire simple, nous attachons le vélo par un fil en un
                    point (par exemple la selle), on trace la droite
                    perpendiculaire au sol passant par ce point et on recommence
                    avec un deuxième point (par exemple le centre du cintre). Le
                    centre d’inertie du vélo se trouve à l’intersection des deux
                    droites.
                  </p>
                  <div className="flex flex-row flex-wrap gap-4 justify-center items-center">
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823198/Mesure_Centre_De_Masse_V%C3%A9lo_1_De_2_fthk4v.jpg"
                      className="w-[30%] h-auto object-cover rounded-lg mx-auto"
                    />
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823199/Mesure_Centre_De_Masse_V%C3%A9lo_2_De_2_nzhfyr.jpg"
                      className="w-[40%] h-auto object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <br />
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <p className="space-y-2 text-slate-300 text-sm">
                      Les mesures ont été réalisée sur un vrai vélo. On a obtenu
                      les résultats suivants :
                    </p>
                    <p className="space-y-2 text-slate-300 text-sm text-center">
                      <LaTeX>
                        {
                          '\\left(y_{1_{G_1}  }, z_{1_{G_1} } \\right)\\approx \\left(0.45E, 1.05HD\\right)'
                        }
                      </LaTeX>
                    </p>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Caractéristiques de l'enfant
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Le frein d’urgence doit être dimensionné pour un enfant, il
                    ne fournira donc pas la même puissance de freinage que si
                    l’usager était un adulte. Les caractéristiques de l’enfant
                    auront donc intérêt majeur sur la suite des calculs, comme
                    sa masse, sa taille, son centre d’inertie, …, mais aussi sa
                    position. En effet, lorsque nous faisons un mouvement, nous
                    déplaçons notre centre d’inertie. Le centre d’inertie d’un
                    individu peut être déterminé à partir de ses proportions
                    segmentaires et de sa position.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <p className="space-y-2 text-slate-300 text-sm">
                      Table anthropométrique de De Lava :
                    </p>
                    <table className="table-auto border-collapse border border-gray-400 mx-auto mt-6">
                      <thead>
                        <tr>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Segment
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Coefficient de masse segmentaire (%)
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Coefficient de centre de masse segmentaire (%)
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Tête + cou
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'6.94'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'50.00'}</LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Tronc supérieur
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'15.96'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'29.99'}</LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Tronc inférieur
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'27.50'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'38.06'}</LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Bras
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'2.71'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'57.72'}</LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Avant-bras
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'1.62'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'45.74'}</LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Main
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'0.61'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'79.00'}</LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Cuisse
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'14.16'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'40.95'}</LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Jambe
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'4.33'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'44.59'}</LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Pied
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'1.37'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'44.15'}</LaTeX>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <p className="text-sm text-slate-400 mt-2 text-center italic">
                      Table anthropométrique de De Lava
                    </p>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Cette table donne les coefficients permettant de calculer
                    les masses et les centres de masse segmentaires d’un corps
                    humain en fonction de sa masse totale M et des longueurs de
                    chaque membre tels que :
                  </p>
                  <div className="flex flex-row flex-wrap gap-4 justify-center items-center">
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823240/Segmentation_Corps_Humain_aa0q7x.jpg"
                      className="w-[40%] h-auto object-cover rounded-lg mx-auto"
                    />
                    <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                      <LaTeX>{'m_s=C_m*M'}</LaTeX>
                      <br />
                      <LaTeX>
                        {
                          '\\overrightarrow{P_sG_s}=C_s*\\overrightarrow{P_sD_s}'
                        }
                      </LaTeX>
                    </div>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Lorsque le système est en descente, on suppose que l’enfant
                    ne pédale pas. On se place dans la situation où les deux
                    pédales se situent à la même hauteur par rapport au sol. Le
                    tronc du corps est incliné vers l’avant.
                  </p>
                  <img
                    src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823212/Position_V%C3%A9lo_pfozb7.jpg"
                    className="w-[50%] h-auto object-cover rounded-lg mx-auto"
                  />
                  <p className="text-sm text-slate-400 mt-2 text-center italic">
                    Table anthropométrique de De Lava
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <p className="space-y-2 text-slate-300 text-sm">
                      La position du centre d’inertie globale est donnée par la
                      formule :
                    </p>
                    <LaTeX>
                      {
                        '\\overrightarrow{OG_2}=\\frac{\\sum_{}^{}{m_i\\overrightarrow{OG_i}}}{\\sum_{}^{}{m_i}}'
                      }
                    </LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Pour trouver les coordonnées de chaque centre d’inertie
                    segmentaire, nous devons également connaître toutes les
                    longueurs segmentaires. Elles peuvent être calculées en
                    fonction de la taille H du sujet grâce au schéma suivant.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823204/Longueurs_Segmentaires_Corps_Humain_olxdjs.png"
                      className="w-[60%] h-auto object-cover rounded-lg mx-auto"
                    />
                    <p className="text-sm text-slate-400 mt-2 text-center italic">
                      Longueur des segments du corps en fonction de la taille H
                      de Winter
                    </p>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On suppose que pour éviter le basculement sur le côté, le
                    centre d’inertie de l’enfant est sur le même plan que le
                    vélo. Les coordonnées du centre d’inertie de l’enfant sont
                    calculées suivant cette méthode à l’aide d’un Excel
                    paramétrable.
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Condition de basculement
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Le frein d’urgence a pour objectif de diminuer la vitesse du
                    système. Or, cette situation présente un risque de
                    basculement dans le cas où la décélération est trop
                    importante. Cela dépend des forces extérieures qui
                    s’appliquent sur le système, ainsi que leur point
                    d’application. Nous utiliserons le principe fondamental de
                    la dynamique appliqué au point de contact entre la roue
                    avant et le sol (point B), car dans le cas d’un basculement
                    vers l’avant, la réaction du sol sur la roue arrière sera
                    nulle.
                  </p>
                  <img
                    src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823236/Sch%C3%A9ma_Situation_tuwc1k.jpg"
                    className="w-[50%] h-auto object-cover rounded-lg mx-auto"
                  />
                  <br />
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On note les repères{' '}
                    <LaTeX>
                      {
                        '\\mathcal{R}_0=\\left(B, \\overrightarrow{x_0}, \\overrightarrow{y_0}, \\overrightarrow{z_0}\\right)'
                      }
                    </LaTeX>{' '}
                    et{' '}
                    <LaTeX>
                      {
                        '\\mathcal{R}_1=\\left(B, \\overrightarrow{x_1}, \\overrightarrow{y_1}, \\overrightarrow{z_1}\\right)'
                      }
                    </LaTeX>
                    , tels que :
                  </p>
                  <div className="flex flex-row flex-wrap gap-4 justify-center items-center">
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823215/Rep%C3%A8re_yjoytd.jpg"
                      className="w-[40%] h-auto object-cover rounded-lg mx-auto"
                    />
                    <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                      <LaTeX>
                        {
                          '\\begin{pmatrix}\\overrightarrow{x_1}\\\\\\overrightarrow{y_1}\\\\\\overrightarrow{z_1}\\end{pmatrix}=\\begin{pmatrix}0 &1  &0  \\\\\\cos\\alpha &0  &-\\sin\\alpha  \\\\\\sin\\alpha &0  &\\cos\\alpha \\end{pmatrix}\\begin{pmatrix}\\overrightarrow{x_0}\\\\\\overrightarrow{y_0}\\\\\\overrightarrow{z_0}\\end{pmatrix}'
                        }
                      </LaTeX>
                    </div>
                  </div>
                  <br />
                  <p className="text-slate-300 leading-relaxed mb-4">
                    D’après le principe fondamental de la dynamique :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        '\\left\\{ T_{\\overrightarrow{F_{ext\\to s }}} \\right\\}_{B,\\mathcal{R_1}}=\\left\\{ \\begin{matrix}\\overrightarrow{R_{\\overrightarrow{F_{ext\\to s }}}}\\\\\\overrightarrow{M_B\\overrightarrow{F_{ext\\to s }}}\\end{matrix} \\right\\}_{B,\\mathcal{R_1}}=\\left\\{ \\begin{matrix}\\overrightarrow{A_s}\\\\\\overrightarrow{\\delta_s}\\end{matrix} \\right\\}_{B,\\mathcal{R_1}}\\Leftrightarrow\\left\\{ \\begin{matrix}\\sum_{}^{}{\\overrightarrow{F_{ext\\to s }}}\\\\\\sum_{}^{}{\\overrightarrow{M_B\\overrightarrow{F_{ext\\to s }}}}\\end{matrix} \\right\\}_{B,\\mathcal{R_1}}=\\left\\{ \\begin{matrix}\\int_{P\\in s}^{}{\\overrightarrow{a_P}\\space dm}\\\\\\int_{P\\in s}^{}{\\overrightarrow{BP}\\wedge \\overrightarrow{a_P}\\space dm}\\end{matrix} \\right\\}_{B,\\mathcal{R_1}}'
                      }
                    </LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Les masses étant toutes soumises à la même accélération, on
                    peut ainsi écrire les deux égalités.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        '\\overrightarrow{P_1}+\\overrightarrow{P_2}+\\overrightarrow{R_{N_A}}+\\overrightarrow{R_{N_B}}+\\overrightarrow{R_{T_A}}+\\overrightarrow{R_{T_B}}=\\overrightarrow{a}\\left(m_1+m_2\\right)'
                      }
                    </LaTeX>{' '}
                    (1)
                    <br />
                    <LaTeX>
                      {
                        '\\overrightarrow{M_B\\overrightarrow{P_1}}+\\overrightarrow{M_B\\overrightarrow{P_2}}+\\overrightarrow{M_B\\overrightarrow{R_{N_A}}}+\\overrightarrow{M_B\\overrightarrow{R_{T_A}}}=\\overrightarrow{\\delta_B\\overrightarrow{P_1}}+\\overrightarrow{\\delta_B\\overrightarrow{P_2}}+\\overrightarrow{\\delta_B\\overrightarrow{R_{N_A}}}+\\overrightarrow{\\delta_B\\overrightarrow{R_{T_A}}}'
                      }
                    </LaTeX>{' '}
                    (2)
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Avec <LaTeX>{'m_1'}</LaTeX> et <LaTeX>{'m_2'}</LaTeX>{' '}
                    respectivement les masses du vélo et de l’enfant. Les
                    moments des forces s’appliquant au point B sont nuls. Après
                    développement, nous obtenons trois nouvelles égalités.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        '\\left(P_1+P_2\\right)\\sin\\alpha-R_{T_A}-R_{T_B}=a\\left(m_1+m_2\\right)'
                      }
                    </LaTeX>{' '}
                    (3)
                    <br />
                    <LaTeX>
                      {'-\\left(P_1+P_2\\right)\\cos\\alpha+R_{N_A}+R_{N_B}=0'}
                    </LaTeX>{' '}
                    (4)
                    <br />
                    <LaTeX>
                      {
                        'P_1\\left(y_{1G_1}\\cos\\alpha-z_{1G_1}\\right)+P_2\\left(y_{1G_2}\\cos\\alpha-z_{1G_2}\\right)-ER_{N_A}=-a\\left(m_1z_{1G_1}+m_2z_{1G_2}\\right)'
                      }
                    </LaTeX>{' '}
                    (5)
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Lorsque l’accélération est négative, le système aura
                    tendance à basculer dans le sens indirecte (vers l’avant).
                    La limite du basculement s’interprète donc comme le moment
                    où la réaction du sol sur la roue arrière devient nulle (au
                    point A). On cherche donc, pour quelle valeur de
                    l’accélération <LaTeX>{'a'}</LaTeX>,{' '}
                    <LaTeX>{'R_{N_A}\\lt 0'}</LaTeX>. On obtient :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        'a_{lim}\\ge \\frac{P_1\\left(y_{1G_1}\\cos\\alpha-z_{1G_1}\\sin\\alpha\\right)+P_2\\left(y_{1G_2}\\cos\\alpha-z_{1G_2}\\sin\\alpha\\right)}{m_1z_{1G_1}+m_2z_{1G_2}}'
                      }
                    </LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Par la suite, nous prendrons une marge de sécurité de 10%
                    sur l’accélération, afin d’éviter le basculement du système
                    dans des situations où le terrain présente des aspérités ou
                    l’enfant se penche vers l’avant par exemple. Cette
                    accélération est en supposant que seul le frein d’urgence
                    affecte le freinage, que l’enfant n’exerce aucune force
                    supplémentaire sur les poignets de frein.
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Force de freinage
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Lors du dimensionnement du système de freinage, il faut
                    trouver un compromis entre la distance d’arrêt du système,
                    la vitesse de déclenchement du frein et l’accélération que
                    procure le frein (accélération négative). En effet, plus la
                    vitesse limite de déclenchement est élevée, plus la distance
                    d’arrêt le sera si le freinage est le même. Si l’on veut à
                    cette même vitesse diminuer la distance d’arrêt, la
                    puissance du freinage devra être plus importante, or elle ne
                    doit pas dépasser l’accélération limite calculer
                    précédemment. Les équations horaires nous permettent
                    d’exprimer la vitesse du système ainsi que sa position en
                    fonction de l’accélération subie. On considère la période du
                    freinage ; de l’instant où le frein d’urgence est activé à
                    l’instant où le système est immobile (sa vitesse est nulle).
                    On suppose que la seule accélération est celle engendrée par
                    le système de freinage d’urgence.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On note <LaTeX>{'V_{lim}'}</LaTeX> la vitesse limite à
                    laquelle se déclenche le frein (<LaTeX>{'m.s^{-1}'}</LaTeX>
                    ), <LaTeX>{'d_A'}</LaTeX> la distance d’arrêt (
                    <LaTeX>{'m'}</LaTeX>) et <LaTeX>{'t_A'}</LaTeX> la durée du
                    mouvement (<LaTeX>{'s'}</LaTeX>). On considère la distance
                    de réaction nulle, car le système se déclenche
                    automatiquement.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        'v\\left(t\\right)=\\int_{}^{}{a\\left(t\\right)dt}+V_{lim}'
                      }
                    </LaTeX>
                    <br />
                    <LaTeX>
                      {'d\\left(t\\right)=\\int_{}^{}{v\\left(t\\right)dt}'}
                    </LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Dans cette partie de l’étude, on suppose que l’accélération
                    est constante, ainsi :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>{'t_A=\\frac{V_{lim}}{a}'}</LaTeX>
                    <br />
                    <LaTeX>{'d_A=\\frac{1}{2}\\frac{{V_{lim}}^{2}}{a}'}</LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    À vélo et plus particulièrement en VTT de descente, il
                    recommandé de freiner majoritairement de l’arrière. Un
                    freinage conséquent de l’avant a tendance à amener le
                    cycliste à passer par-dessus le vélo, or un freinage de
                    l’arrière même retient ce basculement et augment le
                    frottement entre la roue arrière et le sol, donc freine
                    l’ensemble. Reprenons le PFD en y ajoutant la force de
                    freinage.
                  </p>
                  <img
                    src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823238/Sch%C3%A9ma_Situation_Avec_Force_De_Freinage_cjwuvv.jpg"
                    className="w-[50%] h-auto object-cover rounded-lg mx-auto"
                  />
                  <br />
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Les projections sur les axes{' '}
                    <LaTeX>{'\\overrightarrow{y_1}'}</LaTeX> et{' '}
                    <LaTeX>{'\\overrightarrow{z_1}'}</LaTeX> donnent :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        '/\\overrightarrow{y_1}:\\left(P_1+P_2\\right)\\sin\\alpha-R_{T_A}-R_{T_B}-F=a\\left(m_1+m_2\\right)'
                      }
                    </LaTeX>
                    <br />
                    <LaTeX>
                      {
                        '/\\overrightarrow{y_1}:-\\left(P_1+P_2\\right)\\sin\\alpha+R_{N_A}+R_{N_B}=0'
                      }
                    </LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On note <LaTeX>{'\\mu'}</LaTeX> le coefficient de frottement
                    entre une roue et le sol. Les réactions tangentielles et
                    normales du sol sur les roues sont liées par le coefficient
                    de frottement ; <LaTeX>{'R_{T_A}=\\mu R_{N_A}'}</LaTeX> et{' '}
                    <LaTeX>{'R_{T_B}=\\mu R_{N_B}'}</LaTeX>. On en déduit la
                    force de freinage en fonction de l’accélération :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        'F=\\left(P_1+P_2\\right)\\left(\\sin\\alpha-\\mu\\cos\\alpha\\right)-a\\left(m_1+m_2\\right)'
                      }
                    </LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    L’électroaimant du frein permet de presser les patins sur la
                    roue. Chaque patin exerce alors une force normale sur la
                    roue créant de la friction qui a pour effet de freiner
                    l’ensemble. On note \nu le coefficient de frottement entre
                    un patin et la roue. En supposant que chaque patin exerce la
                    même force sur la roue, un patin doit alors exercer une
                    force <LaTeX>{'F_N'}</LaTeX> égale à la moitié de la force
                    totale de freinage :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>{'F_N=\\frac{1}{2}F'}</LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Dans la suite de l’étude, le frein sera dimensionné en
                    fonction de l’énergie qu’il aura à absorber. Les patins
                    transforment l’énergie cinétique en chaleur par friction. Le
                    système est immobile lorsque son énergie cinétique est
                    nulle. Ainsi, l’énergie que doit absorber le frein
                    correspond à l’énergie cinétique du système au début du
                    freinage. On considère que le système n’est pas dans une
                    situation de basculement, sa vitesse de rotation est donc
                    nulle. En revanche les roues tournent, elles possèdent donc
                    une énergie cinétique de rotation. Il faut également
                    compenser la variation de l’énergie cinétique de pesanteur.
                    En effet, dans le cas d’une descente, l’énergie reçu liée à
                    l’altitude tend à favoriser le mouvement. L’énergie
                    cinétique s’exprime donc :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>{'E_T=E_{C_{vélo}}+2E_{C_{roue}}+E_P'}</LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    L’énergie cinétique de translation du vélo à absorber
                    correspond à son énergie cinétique maximale. Sa masse étant
                    constante, son énergie cinétique maximale sera donc atteinte
                    lorsque sa vitesse est maximale, c’est-à-dire à{' '}
                    <LaTeX>{'V_{lim}'}</LaTeX>.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        'E_{C_{vélo}}=\\frac{1}{2}\\left(m_1+m_2\\right){V_{lim}}^{2}'
                      }
                    </LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    L’énergie cinétique d’un objet en rotation est donnée par la
                    relation : <LaTeX>{'E_C=\\frac{1}{2}J\\omega^2'}</LaTeX>,
                    avec J (<LaTeX>{'kg.m^2'}</LaTeX>) le moment d’inertie et{' '}
                    <LaTeX>{'\\omega'}</LaTeX> (<LaTeX>{'rad.s^{-1}'}</LaTeX>)
                    la vitesse de rotation. Le moment d’inertie peut être
                    calculé en intégrant le rayon de la roue R (
                    <LaTeX>{'m'}</LaTeX>) par rapport à sa masse sur le volume ;{' '}
                    <LaTeX>{'J=\\iiint_{V}^{ }{R^2 dm}'}</LaTeX>. On suppose que
                    les roues sont optimisées pour conserver au maximum
                    l’énergie cinétique afin de permettre au cycliste d’aller le
                    plus loin possible en roue libre. On néglige donc la masse
                    des rayons de la roue en supposant que toute la masse de la
                    roue se trouve sur son périmètre. Par conséquent, tous les
                    éléments de masse sont à la distance R du centre de masse.
                    Ainsi :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        'E_{C_{roue}}=\\frac{1}{2}m_{roue}R^2{\\omega_{lim}}^2=\\frac{1}{2}m_{roue}{V_{lim}}^2'
                      }
                    </LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On remarque que lorsque les roues sont optimisées, leur
                    énergie cinétique de rotation tend vers leur énergie
                    cinétique de translation.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    L’énergie potentielle de pesanteur est proportionnelle à la
                    masse du système, l’accélération de pesanteur et à la
                    variation de l’altitude, que l’on peut exprimer aisément en
                    fonction de l’angle de la pente et de la distance d’arrêt.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        'E_P=\\left(m_1+m_2\\right)g\\Delta h=d_A\\left(m_1+m_2\\right)g\\sin\\alpha'
                      }
                    </LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    L’énergie à absorber par le frein vaut donc :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        'E_T=\\left(\\frac{1}{2}\\left(m_1+m_2\\right)+m_{roue}\\right){V_{lim}}^2+d_A\\left(m_1+m_2\\right)g\\sin\\alpha'
                      }
                    </LaTeX>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Coefficient de frottement
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Nous nous intéressons au moment où le patin est en contact
                    avec la roue dans le but de la freiner. Il y a donc un
                    mouvement relatif entre le patin et la roue. On cherche à
                    déterminer le coefficient de frottement dynamique entre le
                    patin et la roue. Pour cela, plusieurs méthodes existent. La
                    première est l’utilisation d’une table de friction. On
                    souhaite calculer le coefficient de frottement dynamique de
                    l’élément 1 sur l’élément 2. On place l’élément 1 sur le
                    deuxième et on y applique une force{' '}
                    <LaTeX>{'\\overrightarrow{F}'}</LaTeX> connue orientée vers
                    le bas s’opposant à la réaction normale. Cette force peut
                    être appliquée grâce à un vérin pneumatique par exemple.
                    Puis on lui applique une deuxième force cette fois de
                    traction <LaTeX>{'\\overrightarrow{T}'}</LaTeX> horizontale
                    jusqu’à avoir un déplacement relatif entre les deux
                    éléments. Cette deuxième force peut être mesurée à l’aide
                    d’un dynamomètre. Le principe fondamental de la dynamique
                    nous dit simplement : <LaTeX>{'\\mu=\\frac{T}{F}'}</LaTeX>{' '}
                    le coefficient de frottement dynamique. Plus le nombre de
                    mesures est important, plus la précision du résultat le
                    sera. A vitesse très faible, on néglige les frottements de
                    l’air.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Il est possible d’appliquer le même procédé pour mesurer le
                    coefficient de frottement dynamique entre le patin et la
                    roue. On peut également le faire directement sur la roue. En
                    sachant quelle force on applique sur les patins{' '}
                    <LaTeX>{'\\overrightarrow{F}'}</LaTeX> , grâce à une pince
                    dynamométrique par exemple, et la force tangente à la roue
                    nécessaire pour la mettre en rotation{' '}
                    <LaTeX>{'\\overrightarrow{T}'}</LaTeX>, on conserve la
                    relation.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Il existe également une méthode moins rigoureuse, mais ne
                    nécessitant qu’une caméra ; le test de décélération. Ce test
                    consiste à donner à un solide (patin) une vitesse initiale
                    par rapport à une surface (roue) et attendre que le
                    mouvement s’arrête. Les seules forces en jeu sont le poids{' '}
                    <LaTeX>{'\\overrightarrow{P}'}</LaTeX>, la réaction normale{' '}
                    <LaTeX>{'\\overrightarrow{R_N}'}</LaTeX> et la réaction
                    tangentielle <LaTeX>{'\\overrightarrow{R_T}'}</LaTeX>. Le
                    principe fondamental de la dynamique nous permet d’écrire :{' '}
                    <LaTeX>{'\\mu=-\\frac{a}{g}'}</LaTeX>, avec a l’accélération
                    mesurée. On remarque que l’accélération est négative, le
                    coefficient de frottement dynamique est donc bien positif.
                    L’accélération peut être calculée grâce à la vidéo en
                    calculant la vitesse d’un point fixe à différentes positions
                    en fonction du temps.
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Détail de l'expérience
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Nous avons réalisé l’expérience avec les moyens à
                    disposition. Pour cela, nous choisit deux éléments dont le
                    contact se rapproche de celui entre le patin et la roue.
                    Nous avons étudié le frottement entre l’effaceur du tableau
                    et une table. Nous avons donné à l’effaceur une vitesse
                    initiale sur la table en filmant l’expérience. Les mesures
                    ont été effectuées à l’aide du logiciel Tracker. Nous avons
                    relevé la position de l’effaceur en pixels à une image
                    d’intervalle à deux instants du mouvement ; une première
                    fois au début du mouvement et une seconde à la fin du
                    mouvement. On note <LaTeX>{'x_1'}</LaTeX>,{' '}
                    <LaTeX>{'x_2'}</LaTeX>, <LaTeX>{'x_3'}</LaTeX> et{' '}
                    <LaTeX>{'x_4'}</LaTeX> les positions relevées dans l’ordre
                    chronologique et <LaTeX>{'\\Delta t'}</LaTeX> la durée d’une
                    image. La caméra utilisée a une résolution de 30FPS soit 30
                    images par secondes, ainsi{' '}
                    <LaTeX>{'\\Delta t=\\frac{1}{30}'}</LaTeX>. Ces positions
                    permettent de calculer la vitesse instantanée de l’effaceur
                    en deux points. On relève également{' '}
                    <LaTeX>{'\\Delta T'}</LaTeX> le nombre d’image entre les
                    deux points de mesures. L’expression de la vitesse devient :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        'a=\\frac{\\left(x_4-x_3\\right)\\left(x_2-x_1\\right)}{\\Delta T{\\Delta t}^2}\\tau'
                      }
                    </LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Avec <LaTeX>{'\\tau'}</LaTeX> la valeur d’un pixel en mètre.
                    Nous l’avons calculé à partir d’une longueur réelle connue
                    qui a servi d’échelle. L’expérience a été réalisé 5 fois.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <p className="space-y-2 text-slate-300 text-sm">
                      Résultats de l'expérience :
                    </p>
                    <table className="table-auto border-collapse border border-gray-400 mx-auto mt-6">
                      <thead>
                        <tr>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Test
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Valeur de <LaTeX>{'a'}</LaTeX> (
                            <LaTeX>{'m.s^{-2}'}</LaTeX>)
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            1
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'-3.86'}</LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            2
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'-4.12'}</LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            3
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'-3.79'}</LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            4
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'-3.45'}</LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            5
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'-3.47'}</LaTeX>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <p className="text-sm text-slate-400 mt-2 text-center italic">
                      Résultats des tests
                    </p>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Nous obtenons un coefficient de frottement dynamique{' '}
                    <LaTeX>{'\\mu\\approx0.38'}</LaTeX>. Ce résultat est proche
                    des valeurs réelles variant de <LaTeX>{'0.3'}</LaTeX> à{' '}
                    <LaTeX>{'0.5'}</LaTeX>.
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Application numérique
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Un Excel paramétrable nous permet de calcule toutes valeurs.
                    Les données d’entrées sont :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • La taille <LaTeX>{'H'}</LaTeX> (<LaTeX>{'mm'}</LaTeX>)
                        et la masse <LaTeX>{'m_2'}</LaTeX> (
                        <LaTeX>{'kg'}</LaTeX>) de l’enfant
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • La taille et la masse <LaTeX>{'m_2'}</LaTeX> (
                        <LaTeX>{'kg'}</LaTeX>) du vélo
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • La pente maximale <LaTeX>{'\\alpha'}</LaTeX> (°)
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • La vitesse limite de déclenchement du frein{' '}
                        <LaTeX>{'V_{lim}'}</LaTeX> (<LaTeX>{'m.s^{-1}'}</LaTeX>)
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • La masse d’une roue <LaTeX>{'m_{roue}'}</LaTeX> (
                        <LaTeX>{'kg'}</LaTeX>)
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • La pression de gonflage des pneumatiques{' '}
                        <LaTeX>{'p'}</LaTeX> (<LaTeX>{'bar'}</LaTeX>)
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Le coefficient de frottement dynamique patin/roue{' '}
                        <LaTeX>{'\\nu'}</LaTeX>.
                      </li>
                    </ul>
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On se place dans la situation d’initiation d’un enfant de 10
                    ans. Nous prenons une taille et une masse dans la moyenne
                    haute, c’est-à-dire une taille de{' '}
                    <LaTeX>{'1450\\space mm'}</LaTeX> pour une masse de{' '}
                    <LaTeX>{'45\\space kg'}</LaTeX>. Sur des sentiers
                    techniques, la vitesse recommandée se situe entre{' '}
                    <LaTeX>{'6'}</LaTeX> et{' '}
                    <LaTeX>{'13\\space km.h^{-1}'}</LaTeX> et les pentes jusqu’à{' '}
                    <LaTeX>{'35'}</LaTeX>°. Les sentiers d’initiations étant
                    adaptés à des débutants, nous prendrons une vitesse limite
                    de déclenchement du frein <LaTeX>{'V_{lim}'}</LaTeX> de{' '}
                    <LaTeX>{'km.h^{-1}'}</LaTeX> et une pente maximale de{' '}
                    <LaTeX>{'25'}</LaTeX>°. Dans cette étude «Pression de
                    gonflage», Jacques Fine exprime le coefficient de roulement
                    d’une roue de vélo en fonction de la pression de gonflage{' '}
                    <LaTeX>{'p'}</LaTeX> ;{' '}
                    <LaTeX>
                      {
                        '\\mu\\approx100\\frac{\\sqrt{0.8342+\\frac{53.258}{p}}}{P}'
                      }
                    </LaTeX>
                    . Afin d’adhérer aux terrains sablonneux et aux obstacles
                    présents, il est conseillé d’avoir une pression de gonflage
                    entre <LaTeX>{'2'}</LaTeX> et{' '}
                    <LaTeX>{'3\\space bars'}</LaTeX>. On calcul{' '}
                    <LaTeX>{'\\mu\\approx0.8'}</LaTeX>.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      Dans ces conditions, voici les résultats obtenus :
                    </h4>
                    <ul className="space-y-2 text-slate-300 text-sm">
                      <li style={{ textIndent: '2em' }}>
                        • L’accélération limite{' '}
                        <LaTeX>{'a_{lim}=-3.5\\space m.s^{-2}'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • La distance d’arrêt{' '}
                        <LaTeX>{'d_A=2.1\\space m'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Le temps d’arrêt <LaTeX>{'t_A=1.2\\space s'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • La norme de la force normale pressante d’un patin{' '}
                        <LaTeX>{'F_N=562.4\\space N'}</LaTeX>.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • L’énergie totale à absorber par le frein{' '}
                        <LaTeX>{'E_T=878,52\\space J'}</LaTeX>.
                      </li>
                    </ul>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Conclusion
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    La puissance de freinage que l’on exerce sur les roues
                    dépend évidemment de la vitesse que l’on possède. Cependant,
                    de nombreux paramètres non négligeables impact également le
                    freinage comme le terrain, la pente, la discipline, …. Selon
                    différents articles comme JCCA1 ou Velomath, la force
                    qu’exerce un patin sur la roue lors du freinage peut varier
                    de <LaTeX>{'10'}</LaTeX> à <LaTeX>{'50\\space kg'}</LaTeX>{' '}
                    pour un freinage de doux à fort. Dans une discipline où les
                    pentes sont relativement importantes et les obstacles
                    fréquents comme le VTT de descente, les freinages sont très
                    souvent forts à très forts. Il n’est donc pas difficile
                    d’imaginer des valeurs dépassant{' '}
                    <LaTeX>{'50\\space kg'}</LaTeX>. Avec nos hypothèses, nous
                    avons obtenus une force normale pressante d’environ{' '}
                    <LaTeX>{'562.4\\space N'}</LaTeX> soit environ{' '}
                    <LaTeX>{'57.3\\space kg'}</LaTeX>. Cette valeur semble
                    réaliste. Cependant, de nombreux paramètres ont été négligé
                    durant cette étude.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Le mouvement est en grande partie affecté par l’air. Nous
                    pouvons commencer par ajouter les frottements liés à l’air
                    dans le bilan des forces qui peut aussi bien tendre à
                    favoriser le mouvement qu’à le freiner. Rappelons la formule
                    des frottements de l’air :{' '}
                    <LaTeX>
                      {
                        '\\overrightarrow{f}=\\frac{1}{2}C_x\\rho S{\\left(\\overrightarrow{V_{vent}}+\\overrightarrow{V_{système}}\\right)}^2'
                      }
                    </LaTeX>
                    . Avec <LaTeX>{'C_x'}</LaTeX> le coefficient de pénétration
                    dans l’air, <LaTeX>{'\\rho'}</LaTeX> la masse volumique de
                    l’air (<LaTeX>{'kg.m^{-3}'}</LaTeX>) et <LaTeX>{'S'}</LaTeX>{' '}
                    la surface de contact avec l’air (<LaTeX>{'m^2'}</LaTeX>).
                    Cette force de frottement s’accompagne de plus par un effet
                    de traînée tendant également à modifier le mouvement.
                    L’étude ne limiterai alors plus au plan en fonction de la
                    direction du vent et la résolution des équations
                    différentielles non linéaires nécessiterai pour certaines
                    d’une approche numérique.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Une autre hypothèse était l’égalité des accélérations de
                    chaque masse. Cela implique que les centres d’inertie des
                    masses ne possèdent pas de déplacement relatif, ce qui n’est
                    pas très réaliste. En effet, lorsque le vélo possède une
                    accélération, le cycliste tend à basculer plus ou moins vers
                    l’avant ou l’arrière dépendant si l’accélération est
                    positive ou négative et de son intensité. Il subit une force
                    d'entraînement. Cet effet a pour conséquence de modifier la
                    position du cycliste par rapport au vélo et ainsi modifier
                    la distance relative entre leur centre d’inertie. Le
                    cycliste peut également changer de position de façon
                    arbitraire.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On pourrait également parler de l’hétérogénéité du terrain
                    ou de l’échauffement du patin sur la roue modifiant ainsi le
                    coefficient de friction. Mais une remarque peut être
                    effectuée sur l’usage patins qui présentent plusieurs
                    défauts. Tous les VTT tout suspendus et semi rigides sont
                    équipés de freins à disque mécanique ou hydraulique. Ce type
                    de frein est plus puissant qu’un frein à patin, mais ce qui
                    rend leur usage si commun sur des terrains tels que le
                    sable, la boue ou l’eau est le système de freinage n’est pas
                    directement exposé aux éléments extérieurs ; le freinage
                    s’effectue au niveau du roulement de la roue. Or le frein
                    entre un patin est la roue est affectée par l’eau, le sable,
                    …, de plus la boue peut s’entasser est finir par bloquer
                    totalement le freinage.
                  </p>

                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                      <div className="p-4 bg-blue-500/10 rounded-lg">
                        <Zap size={32} className="text-blue-400 mx-auto mb-2" />
                        <h4 className="font-medium text-blue-300 mb-1">
                          Électronique
                        </h4>
                        <p className="text-xs text-slate-400">
                          Contrôle et puissance
                        </p>
                      </div>
                      <div className="p-4 bg-green-500/10 rounded-lg">
                        <Settings
                          size={32}
                          className="text-green-400 mx-auto mb-2"
                        />
                        <h4 className="font-medium text-green-300 mb-1">
                          Mécanique
                        </h4>
                        <p className="text-xs text-slate-400">
                          Transmission et freinage
                        </p>
                      </div>
                      <div className="p-4 bg-purple-500/10 rounded-lg">
                        <Target
                          size={32}
                          className="text-purple-400 mx-auto mb-2"
                        />
                        <h4 className="font-medium text-purple-300 mb-1">
                          Interface
                        </h4>
                        <p className="text-xs text-slate-400">
                          Contrôle utilisateur
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Principe de fonctionnement
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        1
                      </div>
                      <div>
                        <h4 className="font-medium text-slate-200">
                          Détection de la demande
                        </h4>
                        <p className="text-sm text-slate-400">
                          Le capteur détecte la pression sur la poignée de frein
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        2
                      </div>
                      <div>
                        <h4 className="font-medium text-slate-200">
                          Traitement du signal
                        </h4>
                        <p className="text-sm text-slate-400">
                          L'Arduino calcule la force de freinage optimale
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        3
                      </div>
                      <div>
                        <h4 className="font-medium text-slate-200">
                          Activation électromagnétique
                        </h4>
                        <p className="text-sm text-slate-400">
                          Le système génère un champ magnétique proportionnel
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        4
                      </div>
                      <div>
                        <h4 className="font-medium text-slate-200">
                          Freinage progressif
                        </h4>
                        <p className="text-sm text-slate-400">
                          La roue ralentit de manière contrôlée et sécurisée
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 4: Électromagnétisme */}
            <section id="electronique" className="glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                4. Dimensionnement de l'électroaimant
              </h2>

              <div className="mb-6">
                <img
                  src="https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Circuit électronique du système"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <p className="text-sm text-slate-400 mt-2 text-center italic">
                  PCB personnalisé pour le contrôle du système électromagnétique
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Champs magnétique de l'électroaimant
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Le système de freinage doit pouvoir être commandé par un
                    seul électroaimant. De plus, pour des raisons de sécurité,
                    le cahier des charges nous impose que l’électroaimant est
                    utilisé pour maintenir le frein au repos. On note{' '}
                    <LaTeX>{'F_e'}</LaTeX> la force magnétomotrice délivrée par
                    l’électroaimant. L’objectif de cette partie est de
                    dimensionner l’électroaimant afin que la force qu’il délivre
                    soit suffisante pour s’opposer au système de frein. Son
                    dimensionnement concerne sa géométrie, les matériaux, le
                    courant qui le traverse, …. L’électroaimant peut être
                    alimenté soit par un courant continu DC, soit par un courant
                    alternatif AC. Les électroaimants alimentés en courant
                    alternatif sont généralement utilisés pour convertir la
                    puissance électrique en chaleur en faisant faire des
                    aller-retours aux charges. Dans notre situation, nous
                    souhaitons dimensionner un électroaimant de maintien. Par
                    conséquent, nous l’alimenteront en courant continu.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      Voici le système de frein :
                    </h4>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823233/Sch%C3%A9ma_%C3%89lectroaimant_z98g6r.jpg"
                      className="w-[50%] h-auto object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Le ressort permet de maintenir les patins sur la roue, ainsi
                    il y a freinage lorsque le ressort est au repos.
                    L’électroaimant génère une force qui s’oppose à celle
                    exercée par le ressort. La contrainte de sécurité est
                    respectée. L’électroaimant est commandé par l’interrupteur{' '}
                    <LaTeX>{'K'}</LaTeX> initialement ouvert. L’activation de
                    l’interrupteur permet de faire circuler le courant dans la
                    bobine et par conséquent induit un champ électrique dans le
                    noyau cylindrique.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    L’électroaimant permet de convertir une puissance électrique
                    en puissance magnétique. Il est constitué d’un noyau
                    ferromagnétique permettant de canaliser les lignes de champ
                    générée par une bobine lorsqu’elle est traversée par un
                    courant d’après la loi de Maxwell-Ampère. C’est l’induction
                    magnétique. La force magnétomotrice résultante dépend du
                    champ magnétique générer par la bobine et du matériau du
                    noyau. Le matériau doit pouvoir être capable de canaliser le
                    plus possible les lignes de champ pour limiter les pertes –
                    les courants de Foucault. Cette propriété s’appelle la
                    perméabilité magnétique <LaTeX>{'\\mu_r'}</LaTeX> exprimée
                    en <LaTeX>{'N.A^{-2}'}</LaTeX>. Un matériau est
                    ferromagnétique lorsque sa perméabilité est très grande
                    devant 1. On suppose que le fil est parfaitement enroulé
                    autour du noyau cylindrique de rayon <LaTeX>{'R'}</LaTeX> (
                    <LaTeX>{'m'}</LaTeX>).
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      Voici le système de frein :
                    </h4>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823229/Sch%C3%A9ma_Champ_Magn%C3%A9tique_pyika6.jpg"
                      className="w-[30%] h-auto object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Le champ magnétique dépend des propriétés géométriques de la
                    bobine et du milieu dans lequel elle se trouve, ainsi que du
                    courant qui la traverse. Le champ magnétique est exprimé en
                    tesla (<LaTeX>{'T'}</LaTeX>) et est donné dans le cas le
                    plus défavorable par la formule :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>{'B=\\frac{\\mu NI}{\\sqrt{l^2+4R^2}}'}</LaTeX>
                    <div className="text-left">
                      <h4 className="font-medium text-slate-200 mb-2">
                        Avec :
                      </h4>
                      <ul className="space-y-2 text-slate-300 text-sm">
                        <li style={{ textIndent: '2em' }}>
                          • <LaTeX>{'N'}</LaTeX> le nombre de spire
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • <LaTeX>{'I'}</LaTeX> l'intensité du courant dans le
                          fil (<LaTeX>{'A'}</LaTeX>)
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • <LaTeX>{'l'}</LaTeX> la longueur du bobinage (
                          <LaTeX>{'m'}</LaTeX>)
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • <LaTeX>{'\\mu'}</LaTeX> la perméabilité magnétique
                          du système : (<LaTeX>{'\\mu=\\mu_0\\mu_r'}</LaTeX>)
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • <LaTeX>{'\\mu_0'}</LaTeX> la perméabilité magnétique
                          du vide :{' '}
                          <LaTeX>
                            {'\\mu_0\\approx4\\pi.{10}^{-7}\\space N.A^{-2}'}
                          </LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • <LaTeX>{'\\mu_r'}</LaTeX> la perméabilité magnétique
                          propre du noyau (<LaTeX>{'N.A^{-2}'}</LaTeX>)
                        </li>
                      </ul>
                    </div>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Le rapport <LaTeX>{'n=\\frac{N}{l}'}</LaTeX> représente le
                    nombre de spires par unité de longueur. Afin d’optimiser
                    l’électroaimant, il est préférable d’augmenter le nombre de
                    spires du bobinage sur une longueur fixe de l’électroaimant.
                    La concentration des spires est limitée par la section du
                    fil à enrouler, car si la section du fil est trop faible, le
                    système peut être exposé à des risques comme un incendie ou
                    des problèmes de performance. La section du fil est un
                    disque de surface <LaTeX>{'S_c'}</LaTeX> (
                    <LaTeX>{'m^2'}</LaTeX>). Elle se calcule à partir de la
                    formule :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>{'S_c=\\frac{\\rho L_cI}{\\Delta U\\%}'}</LaTeX> ;{' '}
                    <LaTeX>{'L_c=2\\pi NR'}</LaTeX>
                    <div className="text-left">
                      <h4 className="font-medium text-slate-200 mb-2">
                        Avec :
                      </h4>
                      <ul className="space-y-2 text-slate-300 text-sm">
                        <li style={{ textIndent: '2em' }}>
                          • <LaTeX>{'\\rho'}</LaTeX> la résistivité électrique
                          du fil (<LaTeX>{'\\Omega.m'}</LaTeX>)
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • <LaTeX>{'L_c'}</LaTeX> la longueur de fil enroulé (
                          <LaTeX>{'m'}</LaTeX>)
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • <LaTeX>{'\\Delta U\\%'}</LaTeX> le pourcentage de la
                          chute de tension par rapport à la tension
                          d’alimentation (<LaTeX>{'V'}</LaTeX>)
                        </li>
                      </ul>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Force magnétomotrice
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Ce qui nous intéresse c’est de savoir quelle sera la force
                    magnétomotrice que l’on pourra généra à partir d’un champ
                    magnétique. La loi de Hopkinson permet de relier le domaine
                    électrique et le domaine magnétique.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>{'NI=\\mathcal{R}\\Phi'}</LaTeX>
                    <div className="text-left">
                      <h4 className="font-medium text-slate-200 mb-2">
                        Avec :
                      </h4>
                      <ul className="space-y-2 text-slate-300 text-sm">
                        <li style={{ textIndent: '2em' }}>
                          • <LaTeX>{'\\mathcal{R}'}</LaTeX> la réluctance du
                          circuit magnétique (<LaTeX>{'H^{-1}'}</LaTeX>)
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • <LaTeX>{'\\Phi'}</LaTeX> le flux magnétique (
                          <LaTeX>{'T.m^{-2}'}</LaTeX>)
                        </li>
                      </ul>
                    </div>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    La réluctance d’un circuit magnétique est sa capacité à
                    résister au champ magnétique. C’est le phénomène inverse de
                    l’inductance. On relie l’inductance et la réluctance en
                    fonction du nombre de spire :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {'L=\\frac{N^2}{\\mathcal{R}_a+\\mathcal{R}_e}'}
                    </LaTeX>
                    <div className="text-left">
                      <h4 className="font-medium text-slate-200 mb-2">
                        Avec :
                      </h4>
                      <p className="space-y-2 text-slate-300 text-sm">
                        Où <LaTeX>{'\\mathcal{R}_a'}</LaTeX> et{' '}
                        <LaTeX>{'\\mathcal{R}_e'}</LaTeX> sont respectivement
                        les réluctances des composants ferromagnétiques et de
                        l’entrefer ;{' '}
                        <LaTeX>
                          {'\\mathcal{R}=\\mathcal{R}_a+\\mathcal{R}_e'}
                        </LaTeX>
                        .
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {'\\mathcal{R}_a=\\frac{1}{\\mu}\\frac{l}{S}'}
                    </LaTeX>
                    <br />
                    <LaTeX>
                      {'\\mathcal{R}_e=\\frac{1}{\\mu_0}\\frac{e+X}{S_e}'}
                    </LaTeX>
                    <div className="text-left">
                      <h4 className="font-medium text-slate-200 mb-2">
                        Avec :
                      </h4>
                      <ul className="space-y-2 text-slate-300 text-sm">
                        <li style={{ textIndent: '2em' }}>
                          • <LaTeX>{'l'}</LaTeX> la longueur du noyau (
                          <LaTeX>{'m'}</LaTeX>)
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • <LaTeX>{'e+X'}</LaTeX> la longueur de l'entrefer (
                          <LaTeX>{'m'}</LaTeX>)
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • <LaTeX>{'S_e'}</LaTeX> la section de l'entrefer (
                          <LaTeX>{'m^2'}</LaTeX>)
                        </li>
                      </ul>
                    </div>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Par analogie avec l’électricité, on parle de circuit
                    magnétique où chaque grandeur magnétique trouve un
                    équivalent en électricité. Le courant électrique est la
                    grandeur qui définit un flux à l’intérieur du circuit, qui
                    transmet l’information. Dans le circuit magnétique on
                    retrouve le flux du champ magnétique \Phi jouant un rôle
                    similaire. La grandeur s’opposant au flux est la résistance
                    en électricité et la réluctance{' '}
                    <LaTeX>{'\\mathcal{R}'}</LaTeX> dans le magnétisme. On
                    définit également d’autres équivalences : la conductivité
                    par la perméabilité <LaTeX>{'\\mu'}</LaTeX> et la force
                    électromotrice par la force magnétomotrice{' '}
                    <LaTeX>{'F_e=NI'}</LaTeX>. Ainsi, la loi d’Hopkinson
                    s’apparente à la loi d’Ohm.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      Schéma équvalent d'Hopkinson :
                    </h4>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752582607/Logo_Office_v97l0u.png"
                      className="w-[30%] h-auto object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    L’inductance de la bobine permet d’exprimer le travail de la
                    force de Laplace qui déplacera le piston dans l’entrefer du
                    noyau. En effet, cette énergie est celle absorbée par le
                    circuit électrique. Elle correspond à la somme des
                    puissances électriques absorbée :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        'W=\\int{}{}{P\\left(t\\right)dt}=\\int{}{}{L\\frac{di\\left(t\\right)}{dt}i\\left(t\\right)dt}=\\frac{1}{2}Li^2\\left(t\\right)'
                      }
                    </LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    En utilisant la loi d’Hopkinson, on relie le travail au flux
                    magnétique.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>{'W=\\frac{1}{2}\\mathcal{R}\\Phi^2'}</LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    La force de Laplace est égale à la variation du travail par
                    rapport au déplacement. Ainsi :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {'F_e=\\frac{dW}{dX}=\\frac{1}{2}\\frac{B^2S}{\\mu}'}
                    </LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Ce qui donne à partir de la formule établie dans la partie
                    précédente :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        'F_e=\\frac{1}{2}\\frac{\\mu_r\\mu_0N^2I^2\\pi}{{\\left(\\frac{l}{R}\\right)}^2+4}'
                      }
                    </LaTeX>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Application numérique
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Le cahier des charges nous impose les contraintes suivantes
                    :
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • Masse du système complet :{' '}
                        <LaTeX>{'<400\\space g'}</LaTeX>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Matériau ferromagnétique à utiliser :{' '}
                        <LaTeX>{'\\mu_r<4000\\space N.A^{-2}'}</LaTeX>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Contraintes géométriques de l’électroaimant : aucune
                        dimension supérieure à <LaTeX>{'5\\space cm'}</LaTeX>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Contraintes géométriques du frein : aucune dimension
                        supérieure à <LaTeX>{'10\\space cm'}</LaTeX>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Tension d’alimentation : AC{' '}
                        <LaTeX>{'<50\\space V'}</LaTeX> ; CC{' '}
                        <LaTeX>{'<120\\space V'}</LaTeX>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Courant dans la bobine :{' '}
                        <LaTeX>{'<1\\space A'}</LaTeX>
                      </li>
                    </ul>
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Nous prenons un noyau cylindrique composé d’un alliage de
                    fer et de nickel. Pour un alliage à <LaTeX>{'36'}</LaTeX>%
                    de nickel, la perméabilité propre du noyau est d’environ{' '}
                    <LaTeX>{'2000\\space N.A^{-2}'}</LaTeX>. Le fil choisit est
                    un fil de cuivre dont la résistivité électrique est de{' '}
                    <LaTeX>{'1.7\\ast{10}^{-8}\\space \\Omega.m'}</LaTeX> et
                    d’une section de <LaTeX>{'0.5\\space {mm}^2'}</LaTeX>. Afin
                    de réduire la consommation et le coût du système,
                    l’intensité du courant doit être faible. Le rayon max d’une
                    spire est de <LaTeX>{'2.5\\space cm'}</LaTeX>. Pour un
                    nombre de spire fixe, on remarque que la force portante
                    augmente lorsque la longueur de l’électroaimant diminue ; on
                    augmente la concentration des spires. Sur l’application
                    GeoGebra, nous entrons la formule suivante :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        'f\\left(x\\right)=\\frac{1}{2}\\frac{\\mu_r\\ast4\\pi\\ast{10}^{-7}I^2\\pi}{{\\left(\\frac{l}{R}\\right)}^2+4}x^2'
                      }
                    </LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On pose <LaTeX>{'\\mu_r=2000'}</LaTeX>,{' '}
                    <LaTeX>{'I=0.5'}</LaTeX>, et <LaTeX>{'R=0.025'}</LaTeX>. Le
                    nombre de spire est représenté par la variable x. Pour l
                    allant de <LaTeX>{'0.01'}</LaTeX> à <LaTeX>{'0.05'}</LaTeX>,
                    le nombre de spire nécessaire pour atteindre une force
                    portante de <LaTeX>{'567\\space N'}</LaTeX> (calculée dans
                    la partie précédente) varie de <LaTeX>{'1517'}</LaTeX> à{' '}
                    <LaTeX>{'2144'}</LaTeX>. Or ce nombre est très grand par
                    rapport à la longueur du solénoïde. En effet, les « couches
                    » d’enroulement du fil augmentent considérablement la taille
                    du système (jusqu’à <LaTeX>{'2.6\\space cm'}</LaTeX>).
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      Schéma équvalent d'Hopkinson :
                    </h4>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823186/Courbe_Nombre_De_Spire_typkuc.png"
                      className="w-[70%] h-auto object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Nous apportons une solution mécanique. On note r le rapport
                    des forces entre la force générée par l’électroaimant et la
                    force résultante des patins sur la roue. Ce rapport est
                    justifié par effet de levier, qui sera expliqué dans la
                    suite de l’étude. Ceci a pour conséquence de diviser par r
                    la force nécessaire à générer par l’électroaimant. Avec un
                    rapport <LaTeX>{'r=\\frac{1}{4}'}</LaTeX>, le nombre de
                    spire nécessaire est de <LaTeX>{'885'}</LaTeX> pour un
                    solénoïde d’une longueur de <LaTeX>{'3\\space cm'}</LaTeX>.
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Conclusion
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    L’étude de notre système nous a conduit au dimensionnement
                    d’un électroaimant, afin de commander le frein d’urgence
                    dans le respect du cahier des charges. La force de freinage
                    à fournir au système atteint des valeurs supérieures à{' '}
                    <LaTeX>{'500\\space N'}</LaTeX>, correspondant à un freinage
                    fort à très fort pour un VTT, or le cahier des charges
                    impose des dimensions maximales relativement faibles pour le
                    noyau ferromagnétique. Le bobinage nécessaire étant bien
                    trop important, nous avons apporté une solution mécanique au
                    problème, diminuant par conséquent la force à délivrer. Les
                    résultats finalement obtenus semblent cohérents et non
                    aberrants.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Cependant, la taille globale limite du système dans le
                    cahier des charges est difficiles à respecter. En effet, les
                    mâchoires du système – les patins – agissent directement sur
                    la roue, ils doivent donc contourner le pneu. Le pneu d’un
                    VTT de descente est très large et atteint facilement un
                    diamètre de <LaTeX>{'6'}</LaTeX> à{' '}
                    <LaTeX>{'6.5\\space cm'}</LaTeX>, ce qui représente plus de
                    la moitié de l’espace disponible. Ces d’autan plus un
                    problème, qu’il faut un bras de levier important pour
                    réduire la force que doit générer l’électroaimant. Le
                    rapport <LaTeX>{'r=\\frac{1}{4}'}</LaTeX> est pratiquement
                    la limite que nous pouvions atteindre et le nombre de spire
                    du solénoïde reste tout de même assez élevé.
                  </p>

                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4">
                    <h4 className="font-medium text-slate-200 mb-3">
                      Composants principaux :
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="text-sm font-medium text-blue-300 mb-2">
                          MOSFET IRF540
                        </h5>
                        <ul className="text-xs text-slate-400 space-y-1">
                          <li>• Commutation haute fréquence</li>
                          <li>• Gestion PWM pour contrôle précis</li>
                          <li>• Protection thermique intégrée</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="text-sm font-medium text-green-300 mb-2">
                          Alimentation 12V
                        </h5>
                        <ul className="text-xs text-slate-400 space-y-1">
                          <li>• Batterie Li-Po 3S</li>
                          <li>• Régulateur 5V pour Arduino</li>
                          <li>• Protection contre les inversions</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Algorithme de contrôle
                  </h3>
                  <div className="bg-slate-800/50 border border-slate-600/50 rounded-lg p-4">
                    <pre className="text-sm text-green-400 overflow-x-auto">
                      {`// Algorithme de freinage adaptatif
void updateBraking() {
  float pressure = readPressureSensor();
  float speed = readSpeedSensor();
  
  // Calcul de la force optimale
  float targetForce = calculateOptimalForce(pressure, speed);
  
  // Application progressive
  applyElectromagneticForce(targetForce);
  
  // Sécurité : freinage d'urgence si nécessaire
  if (emergencyCondition()) {
    emergencyBrake();
  }
}`}
                    </pre>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 5: Electricité */}
            <section id="mecanique" className="glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                5. Circuit électrique
              </h2>

              <div className="mb-6">
                <img
                  src="https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Usinage des pièces mécaniques"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <p className="text-sm text-slate-400 mt-2 text-center italic">
                  Usinage de précision des composants mécaniques
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Dimensionnement d'une batterie
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Dans cette partie, nous chercheront un lien entre
                    l’intensité du courant et la position du piston, afin de
                    déterminer quantité d’énergie que consomme le système. Cette
                    étude se décomposera en deux parties. La première concernera
                    le circuit électrique équivalent et la seconde la partie
                    mécanique.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      a) Equation électrique :
                    </h4>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823230/Sch%C3%A9ma_Circuit_%C3%89lectrique_Primaire_qztppo.jpg"
                      className="w-[50%] h-auto object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Le circuit est commandé par l’interrupteur K. Lorsque
                    l’interrupteur est activé, le courant électrique génère une
                    induction magnétique à l’intérieur du noyau ferromagnétique.
                    Selon la loi de Faraday, le courant magnétique génère une
                    induction magnétique (FCEM), mais aussi une induction propre
                    (<LaTeX>{'L'}</LaTeX>) :{' '}
                    <LaTeX>
                      {
                        '\\overrightarrow{rot}\\overrightarrow{E}=-\\frac{\\partial\\Phi}{\\partial t}=-\\frac{\\partial\\Phi_{ext}}{\\partial t}-\\frac{\\partial\\Phi_p}{\\partial t}'
                      }
                    </LaTeX>
                    . Cela vient du fait que lorsque le piston se déplace dans
                    le champ magnétique, il génère un courant électrique. La
                    résistance symbolise la somme des pertes dans le circuit
                    électrique. On négligera les pertes magnétiques liés aux
                    courant de Foucault et le frottement du piston dans la
                    glissière.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <h4 className="font-medium text-slate-200 mb-2">
                      D’après la loi des mailles :
                    </h4>
                    <LaTeX>
                      {
                        'E-L\\frac{di\\left(t\\right)}{dt}=-\\frac{\\partial Blx\\left(t\\right)}{\\partial t}+Ri\\left(t\\right)\\Leftrightarrow L\\frac{di\\left(t\\right)}{dt}=E-Blv\\left(t\\right)-Ri\\left(t\\right)'
                      }
                    </LaTeX>{' '}
                    (1)
                  </div>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      b) Equation mécanique :
                    </h4>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823235/Sch%C3%A9ma_%C3%89lectroaimant_Avec_Grandeur_bvcbif.jpg"
                      className="w-[50%] h-auto object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <h4 className="font-medium text-slate-200 mb-2">
                      D’après le principe fondamental de la dynamique, la
                      projection sur l’axe{' '}
                      <LaTeX>{'\\overrightarrow{u_x}'}</LaTeX> donne :
                    </h4>
                    <LaTeX>
                      {'-F_e+T=-m\\frac{d^2x\\left(t\\right)}{dt^2}'}
                    </LaTeX>
                    <div className="text-left">
                      <h4 className="font-medium text-slate-200 mb-2">
                        Avec :
                      </h4>
                      <ul className="space-y-2 text-slate-300 text-sm">
                        <li style={{ textIndent: '2em' }}>
                          • <LaTeX>{'F_e'}</LaTeX> la force de Laplace (
                          <LaTeX>{'N'}</LaTeX>) :{' '}
                          <LaTeX>
                            {
                              'F_e=I\\overrightarrow{dl}\\wedge \\overrightarrow{B}'
                            }
                          </LaTeX>
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • <LaTeX>{'T'}</LaTeX> la force de traction exercée
                          par le ressort (<LaTeX>{'N'}</LaTeX>) :{' '}
                          <LaTeX>{'T=kx\\left(t\\right)'}</LaTeX>, avec{' '}
                          <LaTeX>{'k'}</LaTeX> la constante de raideur du
                          ressort (<LaTeX>{'N.m^{-1}'}</LaTeX>)
                        </li>
                        <li style={{ textIndent: '2em' }}>
                          • <LaTeX>{'m'}</LaTeX> la masse du pistion (
                          <LaTeX>{'kg'}</LaTeX>)
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        '\\Rightarrow BLi\\left(t\\right)=kx\\left(t\\right)+m\\frac{d^2x\\left(t\\right)}{dt^2}'
                      }
                    </LaTeX>{' '}
                    (2)
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    c) Relation entre <LaTeX>{'x\\left(t\\right)'}</LaTeX> et{' '}
                    <LaTeX>{'i\\left(t\\right)'}</LaTeX> :
                    <br />
                    On remarque qu’en multipliant l’équation (1) par{' '}
                    <LaTeX>{'i\\left(t\\right)'}</LaTeX> et la deuxième par{' '}
                    <LaTeX>{'v\\left(t\\right)'}</LaTeX>, les deux équations
                    sont homogènes à des puissances (<LaTeX>{'W'}</LaTeX>).
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        '\\left\\{\\begin{array}{cl}(1)\\ast i\\left(t\\right)\\\\(2)\\ast v\\left(t\\right)\\end{array}\\right.=\\left\\{\\begin{array}{cl}L\\frac{di\\left(t\\right)}{dt}i\\left(t\\right)=Ei\\left(t\\right)-BLv\\left(t\\right)i\\left(t\\right)-Ri^2\\left(t\\right)\\\\BLi\\left(t\\right)v\\left(t\\right)=kx\\left(t\\right)v\\left(t\\right)+m\\frac{d^2x\\left(t\\right)}{dt^2}v\\left(t\\right)\\end{array}\\right.'
                      }
                    </LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On injecte la deuxième équation dans la première :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        '\\frac{d}{dt}\\left(\\frac{1}{2}Li^2\\left(t\\right)\\right)=Ei\\left(t\\right)-Ri^2\\left(t\\right)-\\frac{d}{dt}\\left(\\frac{1}{2}mv^2\\left(t\\right)-\\frac{1}{2}kx^2\\left(t\\right)\\right)'
                      }
                    </LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On retrouve l’expression du travail de la force de Laplace.
                    On remarque également que la puissance absorbée provenant de
                    la source d’énergie se convertie également en pertes par
                    effet Joule, en énergie cinétique et en énergie potentielle
                    élastique.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    La batterie doit posséder une capacité d’énergie électrique
                    suffisante pour faire fonctionner le système pendant une
                    certaine durée. Le besoin en énergie <LaTeX>{'B'}</LaTeX>{' '}
                    est égal à la variation de la puissance fournie entre deux
                    instants ;{' '}
                    <LaTeX>{'B=\\int_{t_i}^{t_f}{P\\left(t\\right)dt}'}</LaTeX>.
                    Pour ce calcul, nous le décomposerons selon les quatre
                    phases du mouvement, ainsi :{' '}
                    <LaTeX>{'B=B_1+B_2+B_3+B_4'}</LaTeX>. Avec{' '}
                    <LaTeX>{'B_1'}</LaTeX>, <LaTeX>{'B_2'}</LaTeX>,{' '}
                    <LaTeX>{'B_3'}</LaTeX> et <LaTeX>{'B_4'}</LaTeX>,
                    respectivement les besoins en énergie durant chacune des
                    phases du mouvement :
                    <br />
                    <br />
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • Phase 1 : Durant la phase de repos, l’interrupteur est
                        ouvert ; le courant ne circule pas. Au repos, le système
                        ne consomme donc pas d’énergie.{' '}
                        <LaTeX>{'\\Rightarrow B_1=0\\space J'}</LaTeX>.
                      </li>
                      <br />
                      <li style={{ textIndent: '2em' }}>
                        • Phase 2 : L’énergie consommée correspond à la
                        variation d’énergie entre la position de repos et la
                        position de maintien, c’est-à-dire sur le chemin{' '}
                        <LaTeX>{'\\overrightarrow{AB}'}</LaTeX>. On note{' '}
                        <LaTeX>{'\\Delta t_1'}</LaTeX> l’intervalle de temps
                        entre les deux positions. On a :
                        <LaTeX>
                          {
                            'B_2=\\int_{B}^{A}{Ei\\left(t\\right)dt}=\\frac{1}{2}LI^2+RI^2\\Delta t_1+\\frac{1}{2}m\\Delta v^2\\left(t\\right)+\\frac{1}{2}k\\Delta x^2'
                          }
                        </LaTeX>
                        <br />
                        Pour rappel, le terme{' '}
                        <LaTeX>{'\\frac{1}{2}LI^2'}</LaTeX> est le travail de la
                        force de l’électroaimant <LaTeX>{'F_e'}</LaTeX> sur le
                        déplacement <LaTeX>{'\\Delta x'}</LaTeX>. Les pertes
                        joules du circuit sont liées notamment à la résistance
                        au courant électrique des fils dans le circuit. Elle se
                        calcul par la relation :{' '}
                        <LaTeX>{'R=\\frac{\\rho L_c}{S_c}'}</LaTeX>. Les
                        vitesses initiales et finales sont nulles, la variation
                        d’énergie cinétique est donc nulle ; l’énergie cinétique
                        est restituée au système.{' '}
                        <LaTeX>
                          {
                            '\\Rightarrow B_2=F_e\\Delta x+\\frac{\\rho L_cI^2}{S_c}\\Delta t_1+\\frac{1}{2}k\\Delta x^2'
                          }
                        </LaTeX>
                        .
                      </li>
                      <br />
                      <li style={{ textIndent: '2em' }}>
                        • Phase 3 : En l’absence de mouvement, seul le circuit
                        électrique consomme de l’énergie. On note{' '}
                        <LaTeX>{'\\Delta t_2'}</LaTeX> la durée pendant laquelle
                        le système est en position de maintien. Cette durée
                        correspond donc à l’autonomie du système. Bien que la
                        force exercée sur le piston ait un travail nul,
                        l’aimantation est toujours présente ; la bobine consomme
                        du courant. \Rightarrow{' '}
                        <LaTeX>
                          {
                            'B_3=\\frac{\\rho L_cI^2}{S_c}\\Delta t_2+\\frac{1}{2}LI^2'
                          }
                        </LaTeX>
                        .
                      </li>
                      <br />
                      <li style={{ textIndent: '2em' }}>
                        • Phase 4 : Durant cette phase, l’interrupteur est à
                        nouveau ouvert ; le courant ne circule pas. L’énergie
                        potentielle élastique permet au système de revenir en
                        position de repos.{' '}
                        <LaTeX>{'\\Rightarrow B_4=0\\space J'}</LaTeX>.
                      </li>
                    </ul>
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    La durée de transition entre les deux positions est rapide,
                    afin que la distance parcourue par le vélo avant le freinage
                    soit la plus faible possible. La durée{' '}
                    <LaTeX>{'\\Delta t_1'}</LaTeX> est donc largement
                    négligeable devant <LaTeX>{'\\Delta t_2'}</LaTeX>. Nous
                    prendrons une autonomie de 4 heures, car les sessions de VTT
                    de descente excèdent rarement cette durée surtout pour des
                    non-initiés, notamment en raison de la fatigue musculaire
                    liée aux importantes vibrations et à la concentration
                    exigée.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>
                      {
                        'B=\\frac{3}{2}F_e\\Delta x+\\frac{\\rho L_cI^2}{S_c}\\Delta t_2+\\frac{1}{2}LI^2'
                      }
                    </LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    La capacité de la batterie <LaTeX>{'C'}</LaTeX> (
                    <LaTeX>{'Ah'}</LaTeX>), dépend également de son rendement r,
                    de la tension du parc de batterie <LaTeX>{'V'}</LaTeX> (
                    <LaTeX>{'V'}</LaTeX>) et de la profondeur de décharge que
                    l’on autorise <LaTeX>{'Q'}</LaTeX>. Afin de prolonger la
                    durée de vie de la batterie, la profondeur de décharge
                    recommandée est de <LaTeX>{'80'}</LaTeX>%. Le rendement est
                    de <LaTeX>{'90'}</LaTeX>%. La capacité de la batterie se
                    calcule grâce à la formule :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4 text-center">
                    <LaTeX>{'C=\\frac{B}{Q\\ast r\\ast V}'}</LaTeX>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Or, d’autres éléments consommant du courant s’ajoutent aux
                    besoins énergétiques, tels que le module Bluetooth,
                    l’accéléromètre, les diodes, …
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <table className="table-auto border-collapse border border-gray-400 mx-auto mt-6">
                      <thead>
                        <tr>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Composant
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Courant (<LaTeX>{'A'}</LaTeX>)
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Tension (<LaTeX>{'V'}</LaTeX>)
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Durée de fonctionnement (<LaTeX>{'h'}</LaTeX>)
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Quantité
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Énergie consomée (<LaTeX>{'J'}</LaTeX>)
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Module Bluetooth
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'3.3'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Accéléromètre
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'3.3'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            GPS
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{'3.3'}</LaTeX> - <LaTeX>{'5'}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Résistances
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            Diodes
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            <LaTeX>{''}</LaTeX>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <p className="text-sm text-slate-400 mt-2 text-center italic">
                      Résultats des tests
                    </p>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Autres composants
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Le circuit électrique permet d’alimenter l’électroaimant,
                    mais également d’autres composants assurant d’autres
                    fonctions du cahier des charges. L’utilisateur doit pouvoir
                    commander le système à distance – à partir d’une
                    télécommande ou d’un téléphone. Cette fonction est assurée
                    par un module Bluetooth permettant aussi bien à
                    l’utilisateur d’envoyer des informations au système comme
                    l’activation – ou plutôt la désactivation – du frein, que de
                    recevoir des informations comme le niveau de la batterie. La
                    détermination de la vitesse du vélo est réalisée grâce à un
                    accéléromètre. Le composant mesure à intervalles réguliers
                    la valeur de l’accélération du système en temps réel. Un
                    module de géolocalisation peut également être intégré. Il
                    permet de connaître la localisation du système à toute
                    instant. Cela peut servir dans notre situation à savoir où
                    se trouve chaque enfant ou en cas de vol du vélo. Le
                    microcontrôleur est le composant permettant de commander
                    chaque composant.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      Le module Bluetooth :
                      <br />
                      Le module Bluetooth est le module transceiver RF HC-12
                      SI4438 433MHz. Ce modèle transmet sur des canaux de
                      communication sur la bande <LaTeX>{'433'}</LaTeX>-
                      <LaTeX>{'473.0\\space MHz'}</LaTeX>. Il a une portée d’au
                      moins <LaTeX>{'600\\space m'}</LaTeX>, allant jusqu’à{' '}
                      <LaTeX>{'1000\\space m'}</LaTeX> dans des espaces dégagés
                      ; répond ainsi à la contrainte sur la portée de la
                      télécommande. Tension d’alimentation :{' '}
                      <LaTeX>{'3.3\\space V'}</LaTeX>. Courant d’alimentation :
                      max <LaTeX>{'200\\space mA'}</LaTeX>. Taille du module :{' '}
                      <LaTeX>
                        {
                          '27.8\\space mm\\times14.4\\space mm\\times4\\space mm'
                        }
                      </LaTeX>
                      .
                    </h4>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823203/Module_Bluetooth_d1m4kr.png"
                      className="w-[40%] h-auto object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      L’accéléromètre :
                      <br />
                      L’accéléromètre est le module boussole/gyroscope MPU6050.
                      Il peut être utilisé comme accéléromètre ou gyroscope. Il
                      transmet la valeur de l’accélération instantanée à une
                      fréquence de <LaTeX>{'400\\space kHz'}</LaTeX>, soit une
                      valeur toutes les <LaTeX>{'2.5\\space \\mu s'}</LaTeX>.
                      Tension d’alimentation : <LaTeX>{'3.3\\space V'}</LaTeX>.
                      Courant d’alimentation :<LaTeX>{'4\\space mA'}</LaTeX>.
                    </h4>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823186/Acc%C3%A9l%C3%A9rom%C3%A8tre_jvlj4v.png"
                      className="w-[40%] h-auto object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      Le module de géolocalisation :
                      <br />
                      Le module de géolocalisation est le module GPS GY-NEO6MV2.
                      Il permet de géolocaliser avec précision le système.
                      Tension d’alimentation : <LaTeX>{'3.3'}</LaTeX>-
                      <LaTeX>{'5\\space V'}</LaTeX> en courant continu. Taille
                      du module :{' '}
                      <LaTeX>{'25\\space mm\\times25\\space mm'}</LaTeX>.
                    </h4>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823207/Module_De_G%C3%A9olocalisation_plsbte.png"
                      className="w-[40%] h-auto object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      Le microcontrôleur :
                      <br />
                      Le microcontrôleur est le Nano V3 Arduino. Il permet de
                      commander l’ensemble du système, ainsi que l’alimentation
                      des différents composants. Il possède deux sorties
                      d’alimentations, une en <LaTeX>{'3.3\\space V'}</LaTeX> et
                      l’autre en <LaTeX>{'5\\space V'}</LaTeX>. Il possède
                      également 8 entrées analogiques et 14 entrées/sorties,
                      dont 6 PWM. Les broches délivrent un courant de{' '}
                      <LaTeX>{'40\\space mA'}</LaTeX>. Tension d’alimentation :{' '}
                      <LaTeX>{'6'}</LaTeX>-<LaTeX>{'12\\space V'}</LaTeX>.
                    </h4>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823201/Microcontroleur_rzwo4z.png"
                      className="w-[40%] h-auto object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      Transistor :
                      <br />
                      Le transistor MOSFET joue le rôle de l’interrupteur K. Il
                      est commandé par le microcontrôleur via une sortie
                      logique. Lorsque la sortie est au niveau 0, le transistor
                      est bloqué, le courant ne circule pas dans le solénoïde.
                      Lorsque la sortie est au niveau logique 1, le transistor
                      est saturé, le courant circule dans le solénoïde. Le
                      transistor a pour avantage de ne pas laisser le circuit
                      électrique ouvert et ainsi limiter les parasites
                      extérieurs.
                    </h4>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823241/Transistor_ydm1lr.png"
                      className="w-[40%] h-auto object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      Diodes :
                      <br />
                      Les diodes jouent ici un rôle d’indicateur lumineux. Trois
                      pour indiquer le niveau de la batterie – verte de{' '}
                      <LaTeX>{'50'}</LaTeX> à<LaTeX>{'100'}</LaTeX>%, orange de{' '}
                      <LaTeX>{'20'}</LaTeX> à <LaTeX>{'50'}</LaTeX>% et rouge
                      inférieur à <LaTeX>{'20'}</LaTeX>%. Une pour indiquer le
                      verrouillage du système.
                    </h4>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823193/Diodes_cx73e3.png"
                      className="w-[20%] h-auto object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      Résistances :
                      <br />
                      Les résistances électriques ont la capacité de s’opposer
                      au courant électrique. Elles permettent de limiter le
                      courant dans une maille d’un circuit électrique en créant
                      une chute de potentiel à ses bornes. Elles sont utiles
                      lorsque le courant et/ou la tension est trop importante
                      pour un composant.
                    </h4>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823227/R%C3%A9sistance_wsap4f.png"
                      className="w-[50%] h-auto object-cover rounded-lg mx-auto"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                      <h4 className="font-medium text-blue-300 mb-2">
                        Disque de freinage
                      </h4>
                      <ul className="text-sm text-slate-300 space-y-1">
                        <li>• Matériau : Aluminium 6061</li>
                        <li>• Diamètre : 160mm</li>
                        <li>• Épaisseur : 3mm</li>
                        <li>• Traitement : Anodisation</li>
                      </ul>
                    </div>
                    <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                      <h4 className="font-medium text-green-300 mb-2">
                        Électroaimant
                      </h4>
                      <ul className="text-sm text-slate-300 space-y-1">
                        <li>• Noyau : Fer doux</li>
                        <li>• Bobinage : 500 spires</li>
                        <li>• Résistance : 2.5Ω</li>
                        <li>• Force max : 80N</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Processus de fabrication
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-slate-700/30 rounded-lg">
                      <CheckCircle size={20} className="text-green-400" />
                      <span className="text-slate-300">
                        Modélisation 3D sous SolidWorks
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-slate-700/30 rounded-lg">
                      <CheckCircle size={20} className="text-green-400" />
                      <span className="text-slate-300">
                        Usinage CNC des pièces critiques
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-slate-700/30 rounded-lg">
                      <CheckCircle size={20} className="text-green-400" />
                      <span className="text-slate-300">
                        Assemblage et ajustements
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-slate-700/30 rounded-lg">
                      <CheckCircle size={20} className="text-green-400" />
                      <span className="text-slate-300">
                        Tests de résistance et durabilité
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 6: Modélisation */}
            <section id="tests" className="glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                6. Modélisation et simulation
              </h2>

              <div className="mb-6">
                <img
                  src="https://images.pexels.com/photos/2280568/pexels-photo-2280568.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Tests du système de freinage"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <p className="text-sm text-slate-400 mt-2 text-center italic">
                  Phase de tests intensifs en conditions réelles
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Mécanisme du frein
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Le mécanisme du frein doit permettre de convertir le
                    mouvement de translation transmit au piston par le ressort
                    et le champ magnétique en un mouvement de rotation
                    permettant de modifier le contact entre les patins et la
                    roue. Le schéma cinématique permet de visualiser simplement
                    les mouvements relatifs des différentes classes
                    d’équivalence. Voici le système retenu :
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      Résistances :
                    </h4>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823232/Sch%C3%A9ma_Complet_mdjcpj.jpg"
                      className="w-[50%] h-auto object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    La nomenclature est un outil répertoriant l’ensemble des
                    pièces, leur désignation, leur quantité et autres
                    informations utiles. Nous ne considèrerons que les classes
                    d’équivalence.
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <p className="space-y-2 text-slate-300 text-sm">
                      Résultats de l'expérience :
                    </p>
                    <table className="table-auto border-collapse border border-gray-400 mx-auto mt-6">
                      <thead>
                        <tr>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Classe d'équivalence
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Quantité
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Désignation
                          </th>
                          <th className="border border-gray-400 px-4 py-2 text-center">
                            Informations
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            {'{1}'}
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            1
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            Bâti
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center"></td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            {'{2}'}
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            1
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            Piston
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center"></td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            {'{3}'}
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            2
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            Patin
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center"></td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            {'{4}'}
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            2
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            Biellette
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center"></td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            {'{5}'}
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            1
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            Ressort
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center"></td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            {'{6}'}
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            1
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            Électroaimant
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center"></td>
                        </tr>
                        <tr>
                          <td className="border border-gray-400 px-4 py-2">
                            {'{7}'}
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            2
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center">
                            Bielle
                          </td>
                          <td className="border border-gray-400 px-4 py-2 text-center"></td>
                        </tr>
                      </tbody>
                    </table>
                    <p className="text-sm text-slate-400 mt-2 text-center italic">
                      Résultats des tests
                    </p>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Liaisons entre les classes d’équivalences :
                    <br />
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • Liaison {'{1}'}/{'{2}'} : liaison pivot glissant d’axe{' '}
                        <LaTeX>{'\\left(A,\\space u_x\\right)'}</LaTeX>.
                        L’amplitude du mouvement est notée{' '}
                        <LaTeX>{'\\Delta x'}</LaTeX>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Liaison {'{2}'}/{'{4}'} : liaison pivot d’axe{' '}
                        <LaTeX>{'\\left(B,\\space u_z\\right)'}</LaTeX>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Liaison {'{4}'}/{'{3}'} : liaison pivot d’axe{' '}
                        <LaTeX>{'\\left(C,\\space u_z\\right)'}</LaTeX>
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Liaison {'{1}'}/{'{3}'} : liaison pivot d’axe{' '}
                        <LaTeX>{'\\left(D,\\space u_z\\right)'}</LaTeX>
                      </li>
                    </ul>
                  </p>
                  <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-slate-200 mb-2">
                      Le schéma cinématique devient :
                    </h4>
                    <img
                      src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752582607/Logo_Office_v97l0u.png"
                      className="w-[30%] h-auto object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Un bras de levier est formé par la liaison {'{1}'}/{'{3}'}.
                    Le rapport <LaTeX>{'r'}</LaTeX> vu précédemment est égale au
                    rapport des distances <LaTeX>{'d_1'}</LaTeX> et{' '}
                    <LaTeX>{'d_2'}</LaTeX> ;{' '}
                    <LaTeX>{'r=\\frac{d_2}{d_1}'}</LaTeX>.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    On décrit le système suivant quatre phases :
                    <br />
                    <ul>
                      <li style={{ textIndent: '2em' }}>
                        • Phase 1 : Position de repos : L’interrupteur{' '}
                        <LaTeX>{'K'}</LaTeX> est ouvert, le courant ne circule
                        pas, le noyau de fer n’est donc pas aimanté. Le ressort{' '}
                        {'{5}'} est en position de repos et maintien les
                        biellettes {'{4}'} à un angle de 90° avec l’axe
                        horizontale. Dans cette configuration, les patins{' '}
                        {'{3}'} sont en contact avec la roue.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Phase 2 : Transition repos/maintien : L’interrupteur{' '}
                        <LaTeX>{'K'}</LaTeX> est fermé. Le courant circule dans
                        la bobine générant un champ magnétique dans
                        l’électroaimant {'{6}'}. Le piston {'{2}'} est en
                        déplacement vers l’électroaimant. Les biellettes forment
                        désormais un angle avec l’axe horizontal transmis aux
                        patins par l’intermédiaire des bielles {'{7}'}. Les
                        patins s’éloignent de la roue sur une trajectoire
                        circulaire. L’énergie potentielle élastique du ressort
                        augmente.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Phase 3 : Maintien des patins : L’électroaimant
                        maintien le piston en position « haute ». Les patins ne
                        sont pas en contact avec la roue. L’énergie potentielle
                        élastique est maximum.
                      </li>
                      <li style={{ textIndent: '2em' }}>
                        • Phase 4 : Transition maintien/repos : L’interrupteur{' '}
                        <LaTeX>{'K'}</LaTeX> est ouvert. Le champ magnétique est
                        nul. La force exercée par le ressort n’est plus
                        compensée ; l’énergie potentielle élastique est libérée
                        et tend à ramener le système en position de repos. Il y
                        a à nouveau contact entre les patins et la roue.
                      </li>
                    </ul>
                  </p>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Modélisation 3D
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Afin de mieux visualiser le système, voici une modélisation
                    3D du mécanisme de freinage réalisée sur le logiciel de CAO
                    Fusion 360. Le modèle 3D ne représente pas l’ensemble des
                    composant, seulement ceux réalisant une action mécanique de
                    l’entrainement des patins à partir du piston – les pièces
                    intervenantes dans la partie précédente. La réalisation 3D
                    du mécanisme a permis notamment l’observation des
                    contraintes géométriques, permettant ainsi le
                    dimensionnement de chaque pièce. Voici le modèle 3D :
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 justify-items-center items-center">
                    <div className="w-[70%]">
                      <img
                        src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823220/Vue_De_Dessus_En_Position_De_Repos_lawcs0.png"
                        className="w-[90%] h-auto object-cover rounded-lg mx-auto"
                      />
                      <p className="text-sm text-slate-400 mt-2 text-center italic">
                        Vue de dessus en position de repos
                      </p>
                    </div>
                    <div className="w-[70%]">
                      <img
                        src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823218/Vue_De_Dessus_En_Position_De_Maintien_zwchyi.png"
                        className="w-[90%] h-auto object-cover rounded-lg mx-auto"
                      />
                      <p className="text-sm text-slate-400 mt-2 text-center italic">
                        Vue de dessus en position de maintien
                      </p>
                    </div>
                    <div className="w-[70%]">
                      <img
                        src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823226/Vue_Oblique_En_Position_De_Repos_pjps2v.png"
                        className="w-[90%] h-auto object-cover rounded-lg mx-auto"
                      />
                      <p className="text-sm text-slate-400 mt-2 text-center italic">
                        Vue oblique en position de repos
                      </p>
                    </div>
                    <div className="w-[70%]">
                      <img
                        src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823224/Vue_Oblique_En_Position_De_Maintien_vd6iwn.png"
                        className="w-[90%] h-auto object-cover rounded-lg mx-auto"
                      />
                      <p className="text-sm text-slate-400 mt-2 text-center italic">
                        Vue oblique en position de maintien
                      </p>
                    </div>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    La contrainte majeure est la taille prépondérante du pneu de
                    la roue abritant la chambre à air. Pour rappel, afin
                    d’assurer une adhérence entre la roue et un sol meuble très
                    présent en montagne, la surface de contact entre le pneu et
                    le sol doit être importante, donc le pneu doit être large et
                    la pression de gonflage basse. Par conséquent, les pneus de
                    VTT de descente possèdent généralement un diamètre d’environ{' '}
                    <LaTeX>{'2.5"'}</LaTeX> soit environ{' '}
                    <LaTeX>{'6.35\\space cm'}</LaTeX>. La solution mécanique à
                    cette contrainte est cette forme en U des bielles. Les
                    bielles droites d’origine traversaient le pneu.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 justify-items-center items-center">
                    <div className="w-[70%]">
                      <img
                        src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823243/Vue_De_Dessus_Avec_Roue_kingov.png"
                        className="w-[90%] h-auto object-cover rounded-lg mx-auto"
                      />
                      <p className="text-sm text-slate-400 mt-2 text-center italic">
                        Vue de dessus avec roue
                      </p>
                    </div>
                    <div className="w-[70%]">
                      <img
                        src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823217/Vue_De_Dessus_Avec_Roue___Pneu_usakpx.png"
                        className="w-[90%] h-auto object-cover rounded-lg mx-auto"
                      />
                      <p className="text-sm text-slate-400 mt-2 text-center italic">
                        Vue de dessus avec roue + pneu
                      </p>
                    </div>
                    <div className="w-[70%]">
                      <img
                        src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823223/Vue_Oblique_Avec_Roue___Pneu_itdlqj.png"
                        className="w-[90%] h-auto object-cover rounded-lg mx-auto"
                      />
                      <p className="text-sm text-slate-400 mt-2 text-center italic">
                        Vue oblique avec roue + pneu
                      </p>
                    </div>
                    <div className="w-[70%]">
                      <img
                        src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1752823221/Vue_%C3%89loign%C3%A9e_Avec_Roue___Pneu_24_Pouces_q0jpqs.png"
                        className="w-[90%] h-auto object-cover rounded-lg mx-auto"
                      />
                      <p className="text-sm text-slate-400 mt-2 text-center italic">
                        Vue éloignée avec roue + pneu <LaTeX>{'24"'}</LaTeX>
                      </p>
                    </div>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    L’écart en position de maintien entre les patins et la roue
                    est minime en raison du terrain. En effet, les terrains de
                    pratique de cette discipline sont souvent boueux. La boue
                    peut avoir pour conséquence de diminuer le coefficient de
                    frottement dynamique de la friction du patin sur la roue et
                    réduire le freinage. Plus petit est l’écart, plus petite est
                    la quantité de boue accumulée.
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Liste des pièces :
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <div className="text-2xl font-bold text-green-400 mb-1">
                        98%
                      </div>
                      <div className="text-sm text-slate-300">
                        Efficacité de freinage
                      </div>
                    </div>
                    <div className="text-center p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <div className="text-2xl font-bold text-blue-400 mb-1">
                        35ms
                      </div>
                      <div className="text-sm text-slate-300">
                        Temps de réponse moyen
                      </div>
                    </div>
                    <div className="text-center p-4 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                      <div className="text-2xl font-bold text-purple-400 mb-1">
                        2.5h
                      </div>
                      <div className="text-sm text-slate-300">
                        Autonomie batterie
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Validation sécurité
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <CheckCircle size={20} className="text-green-400" />
                      <span className="text-slate-300">
                        Tests de freinage d'urgence : OK
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <CheckCircle size={20} className="text-green-400" />
                      <span className="text-slate-300">
                        Protection contre la surchauffe : OK
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <CheckCircle size={20} className="text-green-400" />
                      <span className="text-slate-300">
                        Résistance aux intempéries : OK
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 6: Résultats */}
            <section id="resultats" className="glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                6. Résultats et perspectives
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Bilan du projet
                  </h3>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-slate-300 leading-relaxed mb-4">
                      Le projet a atteint tous ses objectifs initiaux. Le
                      système de freinage électromagnétique développé offre une
                      solution innovante et sécurisée pour l'apprentissage du
                      vélo chez les enfants.
                    </p>
                    <p className="text-slate-300 leading-relaxed">
                      Les tests ont démontré l'efficacité du système avec une
                      réduction significative des risques de chute et une
                      amélioration notable de l'expérience d'apprentissage.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-4">
                    Perspectives d'amélioration
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                      <h4 className="font-medium text-blue-300 mb-2">
                        Court terme
                      </h4>
                      <ul className="text-sm text-slate-300 space-y-1">
                        <li>• Optimisation de l'autonomie</li>
                        <li>• Interface utilisateur améliorée</li>
                        <li>• Réduction du poids</li>
                      </ul>
                    </div>
                    <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                      <h4 className="font-medium text-green-300 mb-2">
                        Long terme
                      </h4>
                      <ul className="text-sm text-slate-300 space-y-1">
                        <li>• Intelligence artificielle adaptative</li>
                        <li>• Connectivité smartphone</li>
                        <li>• Commercialisation</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Conclusion */}
            <section className="glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6">
                Conclusion
              </h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-slate-300 leading-relaxed mb-4">
                  Ce projet de frein électromagnétique pour VTT enfant illustre
                  parfaitement l'application concrète de l'ingénierie
                  mécatronique à un problème réel. La combinaison de
                  l'électronique, de la mécanique et de l'informatique a permis
                  de créer une solution innovante et efficace.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  Au-delà de l'aspect technique, ce projet démontre l'importance
                  de l'approche centrée utilisateur en ingénierie,
                  particulièrement quand il s'agit de sécurité des enfants.
                </p>
              </div>
            </section>

            {/* Documents et ressources */}
            <section className="glass-card p-8">
              <h2 className="text-2xl font-bold text-slate-50 mb-6 flex items-center">
                <FileText size={24} className="mr-3 text-purple-400" />
                Documents et ressources
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {documents.map((doc, index) => (
                  <div
                    key={index}
                    className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 hover:bg-slate-700/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-slate-200">
                        {doc.title}
                      </h3>
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          doc.type === 'PDF'
                            ? 'bg-red-500/20 text-red-400'
                            : doc.type === 'ZIP'
                            ? 'bg-yellow-500/20 text-yellow-400'
                            : doc.type === 'MP4'
                            ? 'bg-blue-500/20 text-blue-400'
                            : 'bg-green-500/20 text-green-400'
                        }`}
                      >
                        {doc.type}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 mb-2">
                      {doc.description}
                    </p>
                    <p className="text-xs text-slate-500 mb-3">{doc.size}</p>
                    <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 px-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center space-x-2">
                      <Download size={16} />
                      <span>Télécharger</span>
                    </button>
                  </div>
                ))}
              </div>

              {/* Liens supplémentaires */}
              <div className="mt-8 pt-6 border-t border-slate-700/50">
                <h3 className="text-lg font-semibold text-slate-200 mb-4">
                  Liens utiles
                </h3>
                <div className="flex flex-wrap gap-3">
                  <button className="flex items-center space-x-2 px-4 py-2 bg-slate-700/50 text-slate-200 rounded-lg hover:bg-slate-600/50 transition-colors">
                    <Github size={16} />
                    <span>Code source</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-slate-700/50 text-slate-200 rounded-lg hover:bg-slate-600/50 transition-colors">
                    <Video size={16} />
                    <span>Démonstration vidéo</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-slate-700/50 text-slate-200 rounded-lg hover:bg-slate-600/50 transition-colors">
                    <ExternalLink size={16} />
                    <span>Article technique</span>
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VTTBrakeProject;
