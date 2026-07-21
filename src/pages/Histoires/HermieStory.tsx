import React, { useState, useEffect, useRef } from 'react';
import LaTeX from '../../components/LaTeX';
import {
  ArrowLeft,
  ArrowRight,
  Maximize,
  Minimize,
  Clock,
  Users,
  Star,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  List,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const storyPages = [
  {
    id: 'cover',
    title: 'Couverture',
    elements: [
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/1618606/pexels-photo-1618606.jpeg',
        position: 'full',
      },
      { type: 'title', content: 'Trois points pour mesurer le monde' },
      { type: 'subtitle', content: 'Une aventure géométrique' },
      { type: 'author', content: 'Pierre Segarra' },
    ],
  },
  {
    id: 'scene1',
    title: 'Scène 1 : Un problème de distance',
    elements: [
      { type: 'scene', content: 'Scène 1 : Un problème de distance' },
      {
        type: 'text',
        content:
          'Hermie est assise devant une feuille posée au sol. Sur la feuille, un repère avec deux points A et B. Elle se gratte la tête, frustrée.',
      },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg',
        position: 'personalized',
        disposition: 'w-full max-h-[40%]',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(marmonant) ',
        text: '- Deux points, un repère, et une tortue qui bloque… Super.',
      },
      {
        type: 'text',
        content: 'Hector s’approche, l’air intrigué.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '- Eh bien Hermie, tu as l’air d’avoir un problème. Tu veux un coup de pince ?',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(surprise) ',
        text: '- Oh, Hector ! Oui, s’il te plaît.\n- Je dois trouver la distance entre ces deux points. J’ai bien ma règle, mais sa précision est limitée…',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Hum… Je vois. Ce bon vieux problème de distance dans un repère cartésien. Tu ne travailles pas avec Gumpy ?',
      },
    ],
  },
  {
    id: 'scene1b',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Au début seulement. Il m’a dit : “Demande à Pythagore, il saura”. Ensuite il est parti.\n– Mais impossible de trouver ce Pythagore dans l’annuaire. Tu le connais ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(amusé) ',
        text: '– Je le connais, oui… mais je ne l’ai pas vu depuis… 2500 ans à peu près.',
      },
      {
        type: 'text',
        content: 'Hermie fronce les sourcils, les pattes croisées.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Je ne comprends pas. C’est une vraie personne ? Ou un nom que Gumpy a inventé ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(rit doucement) ',
        text: '– Il a bien existé, oui. Même si je doute qu’il prenne encore les appels.\n– Pythagore était un philosophe et géomètre grec. On estime qu’il est né vers 570 avant notre ère.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(ironique) ',
        text: '– Ah. Ça explique pourquoi je ne le trouve pas sur Tortoogle.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Si tout le monde ou presque a déjà entendu son nom, c’est sans nul doute parce que Pythagore a donné son nom à l’un des premiers et des plus célèbres théorèmes de l’histoire : le théorème de Pythagore !\n – Une relation aussi élégante que redoutablement utile.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(intriguée) ',
        text: '– Maintenant que tu le dis… c’est peut-être bien ce dont Gumpy m’avais parlé en griffonnant des triangles sur un coquillage.\n – Mais qu’est-ce qu’il dit, ce théorème exactement ?',
      },
    ],
  },
  {
    id: 'scene2',
    title: 'Scène 2 : Un très vieux théorème',
    elements: [
      { type: 'scene', content: 'Scène 2 : Un très vieux théorème' },
      {
        type: 'text',
        content:
          "Hector enlève son chapeau de paille et s'installe à côté d'Hermie.",
      },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg',
        position: 'personalized',
        disposition: 'w-full max-h-[40%]',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Au cours du temps, il a connu de nombreuses formulations. Voilà une version simple du théorème :\n<strong className:"text-center">"Dans un triangle rectangle, le carré de l’hypoténuse est égal à la somme des carrés des deux côtés adjacents"</strong>.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(penchant la tête) ',
        text: '– Hmmm… attends. Je crois que je reconnais certains mots.\n– Un triangle rectangle, c’est bien un triangle avec un angle droit, hein ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Exact. Un angle droit, c’est un angle qui fait exactement 90°.\n– Et dans un triangle rectangle, l’hypoténuse, c’est le côté qui se trouve en face de cet angle droit. C’est aussi le plus long.',
      },
    ],
  },
  {
    id: 'scene2b',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– D’accord. Donc les côtés adjacents… ce sont ceux qui forment l’angle droit ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(hochant la tête) ',
        text: '– Parfaitement dit.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(fronçant les sourcils) ',
        text: '– Attends… “le carré de l’hypoténuse”…\n– Est-ce qu’on parle d’un carré comme la figure ? Ou bien… d’une opération ? Et quel rapport avec les triangles ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(avec un petit sourire) ',
        text: '– Ah ! Excellentes questions.\n– À ton avis ?',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(incertaine) ',
        text: '– Euh… les deux ? Je connais le carré, la forme, mais là… on parle de triangles, il doit donc y avoir un autre sens.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(souriant) ',
        text: '– Exactement. Et c’est là que ce théorème devient vraiment intéressant.\n– Tu vois, à l’époque de Pythagore, les mathématiques et la géométrie, ce n’était pas vraiment le même monde.\n– L’un, c’était le monde des formes, des constructions, du concret.– L’autre, c’était celui des nombres, des calculs, de l’abstrait.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Et Pythagore a fait le lien entre les deux ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Et pas qu’un peu. Il a entamé une vraie révolution.\n– Dans la formulation on relève bien des termes géométriques « <em>triangle</em> », « <em>hypoténuse</em> », ainsi que des termes mathématiques « <em>égal</em> », « <em>somme</em> ».\n– Le théorème de Pythagore est l’un des premiers à dire : « <em>Cette figure que tu peux tracer à la main… tu peux aussi la traduire en équation</em> ».',
      },
    ],
  },
  {
    id: 'scene2c',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(les yeux brillants) ',
        text: '– Donc quand on dit « le carré de l’hypoténuse », on peut imaginer un vrai carré, posé sur le triangle ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Oui. Tu peux littéralement construire un carré sur chaque côté du triangle. Il s’agit d’ailleurs d’une représentation très populaire du théorème de Pythagore.\n– Et ce que le théorème affirme, c’est que la surface du grand carré (celui de l’hypoténuse) est exactement égale à la somme des deux autres.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Juste pour être sûre… le carré de l’hypoténuse, c’est la surface du carré de même longueur ? Donc si l’hypoténuse mesure 3 unités, alors son carré est 3x3=9 unités…',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Bravo ! Tu viens de dire tout haut ce qui a mis des siècles à se formaliser.\n– Pour alléger l’écriture, on note 3² pour 3x3 et on le lit « 3 au carré ». La définition du théorème s’écrit alors a²+b²=c², avec a et b les longueurs des côtés adjacents et c la longueur de l’hypoténuse.\n– Le théorème de Pythagore, c’est la rencontre entre le dessin et la formule.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– C’est beau… et tout ça juste en partant d’un triangle avec un angle droit.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Tout ça… et bien plus encore.',
      },
    ],
  },
  {
    id: 'scene3',
    title: 'Scène 3 : Résolution du problème',
    elements: [
      { type: 'scene', content: 'Scène 3 : Résolution du problème' },
      {
        type: 'text',
        content: 'Hermie regarde à nouveau sa feuille.',
      },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg',
        position: 'personalized',
        disposition: 'w-full max-h-[40%]',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Bon… revenons à mon problème de départ.\n– En quoi le théorème de Pythagore peut m’aider à trouver la distance entre ces points ? Il n’y a pas de triangle sur ma feuille.',
      },
      {
        type: 'text',
        content: 'Hector s’approche doucement, les bras croisés.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Et si tu construisais un triangle rectangle avec ces deux points ?',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(intriguée) ',
        text: '– Je veux bien, mais je ne vais pas dessiner un triangle sorti de nulle part…, si ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Il y a une astuce bien sûr !\n– Tu as déjà deux points, il faut juste choisir le troisième judicieusement…',
      },
    ],
  },
  {
    id: 'scene3b',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(observant attentivement son dessin) ',
        text: '– D’accord. Je vais placer un point C tel que le triangle ABC soit rectangle en C…',
      },
      {
        type: 'text',
        content: 'Elle trace le triangle en reliant les points.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Voilà ! J’ai un triangle rectangle ABC, rectangle en C.\n– Et je veux la distance entre A et B… c’est donc l’hypoténuse.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Parfait raisonnement. Tu as déjà réalisé la moitié du travail.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Eh bien… si je regarde les coordonnées de A et B, je peux déduire la longueur de AC en regardant la différence sur l’axe horizontal, et celle de CB avec la différence sur l’axe vertical.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– C’est ce qu’on appelle la projection. Tu regardes comment A et B se projettent sur les axes. Continue.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(ouvrant grand son carnet) ',
        text: '– Si A a pour coordonnées (3, 5) et B a pour coordonnées (7, 2), alors…\n– AC = |7 - 3| = 4\n– CB = |2 - 5| = 3\n– Donc AB² = 3² + 4² = 9 + 16 = 25\n– Donc AB = sqrt{25}… soit 5 unités.',
        richText: [
          '– Si A a pour coordonnées (3 ; 5) et B a pour coordonnées (7 ; 2), alors…\n– AC = |7 - 3| = 4\n– CB = |2 - 5| = 3\n– Donc AB² = 3² + 4² = 9 + 16 = 25\n– Donc AB =',
          <LaTeX>{'\\sqrt{25}'}</LaTeX>,
          '… soit 5 unités.',
        ],
      },
      {
        type: 'text',
        content: 'Elle s’arrête, puis lève lentement les yeux vers Hector.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– J’ai réussi ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(avec un air théâtral) ',
        text: '– C’est plus qu’une réussite, c’est une démonstration de maîtrise, jeune tortue.\n– Tu as parfaitement appliqué le théorème de Pythagore.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(fière mais modeste) ',
        text: '– Hé… pas mal pour une tortue d’eau douce.',
      },
    ],
  },
  {
    id: 'scene4',
    title: 'Scène 4 : Et si le triangle n’est pas rectangle ?',
    elements: [
      {
        type: 'scene',
        content: 'Scène 4 : Et si le triangle n’est pas rectangle ?',
      },
      {
        type: 'text',
        content:
          'Hermie referme doucement son carnet, l’air songeuse, puis regarde la nature environnante.',
      },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg',
        position: 'personalized',
        disposition: 'w-full max-h-[40%]',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Dis, Hector…\n– Ça ne marche que parce que mon triangle est rectangle, non ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(penchant la tête) ',
        text: '– Oui… c’est là que réside toute la magie du théorème de Pythagore.\n– Il s’applique uniquement aux triangles qui ont un angle droit.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Mais dans la nature…\n– C’est rare, les angles droits. Les arbres, les rochers, les montagnes… ils ne forment pas de beaux coins de 90°.\n– Alors… qu’est-ce qu’on fait dans ces cas-là ?',
      },
    ],
  },
  {
    id: 'scene4b',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(le regard lointain, comme s’il remontait le temps) ',
        text: '– Ah… voilà une très belle question.\n– Ce théorème t’a appris une chose importante : si tu connais deux côtés dans un triangle rectangle, alors tu peux calculer le troisième.\n– Mais cette idée n’a pas besoin d’un angle droit…',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(surprise) ',
        text: '– Tu veux dire…\n– Que même dans un triangle complètement de travers je peux utiliser le théorème de Pythagore ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Pas si vite. Le théorème de Pythagore ne marche que pour des triangles rectangles, c’est l’idée de l’existence d’une relation entre les longueurs d’un triangle qui est valable pour tous les triangles.\n– Je te propose une petite expérience.',
      },
      {
        type: 'text',
        content:
          'Il ramasse deux petits bâtons dans le sable et les dispose bout à bout en formant un angle.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Tiens, prends ces deux bâtons. Tiens-les bien aux extrémités. Ne change pas leur taille.\n– Maintenant, referme-les pour former un triangle. Peu importe l’angle.',
      },
      {
        type: 'text',
        content:
          'Hermie obéit et rapproche les extrémités libres. Elle forme un triangle.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Voilà. Un triangle qui penche un peu… avec un côté en moins… mais un triangle quand même.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Très bien. Maintenant… modifie l’angle. Referme plus ou moins fort.\n– C’est justement ce côté absent qui nous intéresse.',
      },
    ],
  },
  {
    id: 'scene4c',
    title: '',
    elements: [
      {
        type: 'text',
        content:
          'Hermie s’exécute, bougeant les bâtons pour former différents angles.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– La forme du triangle change…\n– Et la distance entre les extrémités libres change aussi !',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Exactement.\n– Le troisième côté dépend à la fois de la longueur des deux bâtons… et de l’angle entre eux.\n– Tu peux même remarquer qu’en fixant la longueur de tes bâtons et ton angle, alors tu ne peux former qu’un seul triangle.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(lentement) ',
        text: '– Donc… si je connais deux longueurs et l’angle entre elles…\n– Je peux quand même trouver la troisième ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– C’est bien ce qu’ont pensé de nombreux mathématiciens…\n– Et c’est ce raisonnement qui a mené à une autre relation, plus générale : une qui fonctionne pour tous les triangles.\n– Y compris ceux qui n’ont aucun angle droit.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(frappant du plat de sa patte) ',
        text: '– Une version améliorée du théorème de Pythagore ? Un super théorème de Pythagore ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– C’est à peu près ça, oui. On dira plutôt que c’est une version étendue.\n– On l’appelle le théorème d’Al-Kaashi.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Al… quoi ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Tu verras. Mais avant de s’y plonger…\n– Tu dois d’abord mieux comprendre ce que ces angles te racontent.',
      },
    ],
  },
  {
    id: 'scene5',
    title: 'Scène 5 : Un découpage astucieux',
    elements: [
      { type: 'scene', content: 'Scène 5 : Un découpage astucieux' },
      {
        type: 'text',
        content:
          'Hector dessine un triangle quelconque dans le sable avec sa pince.',
      },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg',
        position: 'personalized',
        disposition: 'w-full max-h-[40%]',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Voici un triangle ABC qui n’a pas d’angle droit.\n– Maintenant… je place un point H juste ici sur le segment [AB] de telle sorte que les segments [AB] et [CH] forment un angle droit.\n– Que remarque-tu ?',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(les pattes jointes) ',
        text: '– Hmm… Tu as découpé le triangle en deux triangles rectangles !',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '–  Tout à fait.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '–  Et ça marche toujours ?',
      },
    ],
  },
  {
    id: 'scene5b',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hector',
        text: '–  Bien sûr, tu pourras toujours découper un triangle quelconque en deux triangles rectangles.\n –  Parfois… le point H se trouvera en dehors du triangle, mais cela ne change rien pour la suite. Cette construction s’appelle la hauteur.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '–  C’est génial ! Je vais pouvoir utiliser le théorème de Pythagore !',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(commençant à écrire ses calculs en murmurant) ',
        text: '–  Les triangles ACH et BCH sont tous deux rectangles en H… je peux donc appliquer le théorème de Pythagore pour chacun des deux… Cela me donne…\nAH²+CH²=AC² et BH²+CH²=BC²\n–  Cela me donne deux expressions de CH²… donc…\nAC²-AH²=BC²-BH²\nAC²-BC²=AH²-BH²',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(s’arrêtant brusquement) ',
        text: '–  Je me suis trompée !\n–  On voulait une relation entre AC, BC et AB… non ? Là je ne connais ni AH ni BH.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '–  Doucement, doucement !\n–  Tu n’as pas fait d’erreur. Le théorème de Pythagore ne peut juste pas t’amener plus loin.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '–  Ah oui ! Les angles ! Il faut s’intéresser aux angles !',
      },
    ],
  },
  {
    id: 'scene6',
    title: 'Scène 6 : Le théorème de Thalès',
    elements: [
      { type: 'scene', content: 'Scène 6 : Le théorème de Thalès' },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg',
        position: 'personalized',
        disposition: 'w-full max-h-[40%]',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Dis-moi Hermie, as-tu déjà entendu parler de Thalès ?',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '–  Je ne crois pas. C’est un autre de tes amis ?',
      },
      {
        type: 'text',
        content: 'Tout en riant, Hector dessine une nouvelle figure.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '–  Voici une situation de Thalès.\n–  Quelles remarques peux-tu faire sur ces deux triangles ?',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '–  Ils ont l’air identiques… mais de tailles différentes.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '–  Très bonne remarque. On dit que ces triangles sont semblables. Leurs longueurs sont différentes, mais leurs angles sont les mêmes.\n– De plus, les longueurs des triangles semblables sont proportionnelles.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '–  Je connais ça, la proportionnalité ! Les rapports des longueurs des deux triangles sont tous les mêmes. C’est bien ça ?',
      },
    ],
  },
  {
    id: 'scene6b',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(en écrivant la formule) ',
        text: "–  Oui ! Et c’est exactement la définition du théorème de Thalès.\nAB/A'B'=AC/A'C'=BC/B'C'",
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(recopiant dans son carnet) ',
        text: '–  Et voilà… ça me fait deux formules en poche reliant la géométrie et les mathématiques.\n–  L’autre jour avec Gumpy, on a appris que la somme des angles d’un triangle forme un angle plat, soit 180°. Est-ce que je peux affirmer que deux triangles sont semblables s’ils possèdent au moins deux angles égaux ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: "–  Excellente remarque !\n–  Je suis content que tu en parles, parce que c’est exactement ce qui va nous servir pour la suite.\n–  Le théorème de Thalès nous permet d’affirmer des égalités sur les rapports des côtés d’un même triangle.\nAC/AB=A'C'/A'B'	BC/AB=B'C'/A'B'	BC/AC=B'C'/A'C'\n– Cependant, ces égalités dépendent de deux angles comme tu l’as fait remarquer.\n–  Que se passe-t-il si on prend des triangles rectangles ? Et oui… encore des triangles rectangles.",
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '–  Ils possèdent tous un angle droit. Il suffit donc… qu’au moins un de leurs deux autres angles soit égaux pour qu’ils soient semblables.\n–  Ce qui veut dire qu’avec des triangles rectangles, ces égalités ne dépendent plus que d’une mesure d’angle.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '–  Joliment dis !\n–  Des noms ont été donnés à ces rapports : le cosinus, le sinus et la tangente.',
      },
    ],
  },
  {
    id: 'scene6c',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(enjouée) ',
        text: '–  C’est donc ça ! J’en ai entendu parler plus d’une fois, mais sans savoir ce que cela représentait.\n–  Je note !',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(murmurant à nouveau en écrivant dans son carnet) ',
        text: '–  Alors le cosinus vaut AC/AB… AB est l’hypoténuse… AC forme l’angle que je considère avec l’hypoténuse… c’est donc le côté adjacent à l’angle… c’est donc le rapport du côté adjacent sur l’hypoténuse… De même pour le sinus… BC est le côté opposé…\ncosinus=adjacent/hypoténuse	sinus=opposé/hypoténuse		tangente=opposé/adjacent\n–  Je n’ai plus qu’à reprendre là où j’en étais…',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie:
          '(ressortant ses précédant calculs et réfléchissant à voix haute) ',
        richText: [
          '–  Je vais appeler cet angle',
          <LaTeX>{'\\alpha'}</LaTeX>,
          '(alpha). J’ai alors…',
          <br />,
          <LaTeX>
            {
              '\\cos{\\left(\\alpha\\right)}=\\frac{AH}{AC}\\Longrightarrow AH=AC\\cos{\\left(\\alpha\\right)}'
            }
          </LaTeX>,
          <br />,
          '–  Maintenant je fais ça… puis ça… et enfin… Voilà !',
          <br />,
          <LaTeX>
            {'{BC}^2={AC}^2+{AB}^2-2AC.AB\\cos{\\left(\\alpha\\right)}'}
          </LaTeX>,
        ],
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(étonnée) ',
        text: '– Attends…\n– C’est comme Pythagore, mais avec un truc en plus !',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        richText: [
          '–  Bravo Hermie ! Tu as retrouvé la définition du théorème d’Al-Kaashi, également appelé la loi des cosinus.',
          <br />,
          '–  Bonne observation. Tu peux interpréter le terme',
          <LaTeX>{'-2AC.AB\\cos{\\left(\\alpha\\right)}'}</LaTeX>,
          'comme une correction lorsque le triangle n’est pas rectangle. Si',
          <LaTeX>{'\\alpha=90°'}</LaTeX>,
          'alors cette correction vaut 0 et on retrouve alors le théorème de Pythagore.',
        ],
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Super…\n– Attends… tu veux dire qu’avec deux longueurs et un seul angle, je peux dessiner n’importe quel triangle ?\n– C’est comme avoir une recette… avec presque rien.',
      },
    ],
  },
  {
    id: 'scene6d',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hector',
        richText: [
          '– Pas seulement !',
          <br />,
          '– En appliquant ce théorème sur les trois angles de ton triangle, tu peux réussir à montrer une autre égalité permettant de relier toute les longueurs et les angles que voici.',
          <br />,
          <LaTeX>
            {
              '\\frac{a}{\\sin{\\left(\\alpha\\right)}}=\\frac{b}{sin{\\left(\\beta\\right)}}=\\frac{c}{\\sin{\\left(\\gamma\\right)}}'
            }
          </LaTeX>,
          <br />,
          '– On l’appelle la loi des sinus.',
        ],
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Avec toutes ces formules, rien ne m’arrêtera.\n– Timing parfait… c’est l’heure de manger !',
      },
    ],
  },
  {
    id: 'scene7',
    title: 'Scène 7 : Une pause… un regard vers le monde',
    elements: [
      {
        type: 'scene',
        content: 'Scène 7 : Une pause… un regard vers le monde',
      },
      {
        type: 'text',
        content:
          'Hermie sort de son sac un roulé aux algues qu’elle commence à déguster. Elle regarde la formule qu’elle vient d’écrire dans son carnet. Elle dessine un petit triangle à côté, avec des annotations, puis referme le carnet.',
      },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg',
        position: 'personalized',
        disposition: 'w-full max-h-[40%]',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– J’étais partie pour mesurer une distance…\n– Et voilà que je découvre des théorèmes vieux de plusieurs centaines d’années.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(amusé) ',
        text: '– C’est souvent comme ça, avec les maths.\n– On croit chercher une réponse, et on trouve sur une civilisation entière.',
      },
      {
        type: 'text',
        content:
          'Ils s’assoient tous les deux sur un rocher plat, le vent remue doucement les feuilles d’algues séchées.',
      },
    ],
  },
  {
    id: 'scene7b',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(regardant l’horizon) ',
        text: '– Tu crois qu’on pourrait… utiliser tout ça pour dessiner une carte ?\n– Tu sais… avec des repères, des points, des distances…',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– C’est exactement comme ça qu’on a commencé à mesurer le monde.\n– Un arbre, un clocher, un caillou bien placé…\n– Et hop : un triangle.\n– Et un triangle, on l’a vu, c’est déjà beaucoup.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Alors… on pourrait essayer ?\n– Cartographier un petit coin de monde ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Je crois que c’est le moment idéal pour une nouvelle aventure.\n– Laisse-moi juste un peu de temps pour finir de manger et remettre mon chapeau.\n– Mais cette fois… c’est toi qui prends la tête de l’expédition.\n',
      },
    ],
  },
  {
    id: 'scene8',
    title: 'Scène 8 : La tortue cartographe',
    elements: [
      {
        type: 'scene',
        content: 'Scène 8 : La tortue cartographe',
      },
      {
        type: 'text',
        content:
          'Un peu plus tard. Hermie marche lentement, le carnet ouvert, une petite règle calée dans sa patte. Hector la suit, l’air paisible. Devant eux s’étale un paysage : quelques arbres, un gros rocher, une vieille cabane sur pilotis.',
      },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg',
        position: 'personalized',
        disposition: 'w-full max-h-[40%]',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Bon. Voilà notre terrain d’exploration.\n– On a trois repères : le rocher (R), l’arbre (A) et le toit de la cabane (C).\n– Notre mission : tracer une carte.',
      },
      {
        type: 'dialogue',
        character: 'Gumpy',
        didascalie:
          '(sortant de nulle part comme à son habitude, énergique et sautillant) ',
        text: '– Une mission !\n– Voilà quelque chose qui parle !\n– Qu’est-ce que je peux faire ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Tiens donc, regardez qui refait surface…',
      },
    ],
  },
  {
    id: 'scene8b',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Gumpy',
        text: '– Dis Hermie… comment comptes-tu cartographier la zone ? Tu as un satellite caché dans ton sac ?',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– J’ai mieux : un théorème.',
      },
      {
        type: 'text',
        content:
          'Elle sourit, puis trace un triangle sur une page vierge et place les points R, A et C sur la feuille.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– On va prendre des mesures.\n– Je vais aller au pied de cet arbre et toi Gumpy sur le rocher là-bas et on va mesurer la distance entre ces deux repères.\n– Il faudra ensuite mesurer les angles, mais je n’ai ni règle, ni rapporteur. Je me demande bien comment ils faisaient à l’Antiquité.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie:
          '(bien préparé pour l’expédition, sort d’un buisson de la ficelle, du papier, du carton et des morceaux de bois) ',
        text: '– Je vous propose de fabriquer vos propres outils.\n– Commençons par la règle…',
      },
      {
        type: 'dialogue',
        character: 'Gumpy',
        text: '– Je sais ! Je sais !\n– Il faut faire des nœuds sur la ficelle à intervalles réguliers.',
      },
      {
        type: 'dialogue',
        character: 'Gumpy',
        didascalie: '(se hâtant à la tâche à peine ayant terminé sa phrase) ',
        text: '– Je vais prendre ce bâton comme unité de mesure…',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Dans ce cas… je m’occupe des rapporteurs.\n– Je suppose que la feuille sert à noter les angles.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Tout à fait !\n – Il te suffit de plier la feuille une première fois en deux, puis de la relier sur elle-même en joignant les plis pour former des angles deux fois plus petit à chaque étape. Plus tu réaliseras d’étapes, plus tu pourras mesurer des angles précis.',
      },
    ],
  },
  {
    id: 'scene8c',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(réalisant soigneusement les pliages) ',
        text: '– Et voilà !\n– Maintenant je fixe mon rapporteur improvisé sur le morceau de carton. Puis le tout sur un bâton servant de trépied.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Je te propose que l’on en fasse un deuxième le temps que Gumpy finisse avec les nœuds.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– J’ajoute deux petites ficelles partant du centre pour relever les angles.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(une fois tous les outils réalisés) ',
        text: '– Ça y est ! Nous sommes prêts !\n– Gumpy, je me place au pied de l’arbre en tenant l’extrémité de la ficelle. Il faut bien compter le nombre de nœuds jusqu’au rocher.',
      },
      {
        type: 'dialogue',
        character: 'Gumpy',
        text: '– C’est parti !\n– 1… 2… 3…',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(prenant un des rapporteurs) ',
        text: '– Je vais avec Gumpy… il faut que je me dégourdisse les pinces.',
      },
      {
        type: 'dialogue',
        character: 'Gumpy',
        text: '– 18 NŒUDS !',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Je note.\n– Tu sais, on n’est pas si loin, pas besoin de crier.\n– Je mesure l’angle entre la cabane et le rocher…\n– Et toi, Gumpy, tu regardes la cabane et l’arbre. On compare ensuite.',
      },
      {
        type: 'dialogue',
        character: 'Gumpy',
        didascalie: '(demandant discrètement à Hector) ',
        text: '– Pourquoi ne pas juste mesurer toutes les distances avec la ficelle ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Il y a plusieurs raisons à cela.\n– Il est souvent compliqué d’atteindre un endroit et en ligne droite. Il y a des obstacles et à ma connaissance… les crevettes ne volent pas.',
      },
    ],
  },
  {
    id: 'scene8d',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Gumpy',
        text: '– J’aimerais bien…',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– De plus, une mesure d’angle est souvent bien plus précise qu’une mesure de longueur. Surtout sur de longues distances.',
      },
      {
        type: 'dialogue',
        character: 'Gumpy',
        didascalie: '(s’adressant cette fois à Hermie) ',
        text: '– Le dispositif est placé.\n– Comment je fais maintenant ?',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Tu aligne ton œil avec le centre est le toit de la cabane, puis tu places une première ficelle sur l’angle mesuré.\n– Puis tu fais la même chose, mais avec l’arbre où je me trouve.\n– Tu n’as plus qu’à lire la différence entre les angles.',
      },
      {
        type: 'dialogue',
        character: 'Gumpy',
        text: '– 68° ici.\n– Je répète : six-huit. Pas soixante-huit mètres, hein, juste l’angle.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(notant sur son schéma) ',
        richText: [
          '–  Ici j’ai mesuré ',
          <LaTeX>{'79°'}</LaTeX>,
          '… l’angle ',
          <LaTeX>{'\\widehat{ACR}'}</LaTeX>,
          ' mesure donc ',
          <LaTeX>{'180-79-68=33°'}</LaTeX>,
          '. – Place au petit moment mathématique… j’applique la loi des sinus…',
        ],
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(entourant le résultat dans son carnet avec fierté) ',
        text: '– J’ai trouvé !\n– Distance jusqu’à la cabane depuis l’arbre : environ 32 nœuds.\n– Depuis le rocher : 30 nœuds.\n– Et on n’a même pas eu besoin de marcher jusque-là.',
      },
      {
        type: 'dialogue',
        character: 'Gumpy',
        text: '– Et encore moins de voler.\n– De vrais cartographes.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(impressionné) ',
        text: '– Pas mal, Capitaine Hermie.',
      },
    ],
  },
  {
    id: 'scene8e',
    title: '',
    elements: [
      {
        type: 'text',
        content:
          'Ils rigolent, puis se rejoignent pour admirer la carte d’Hermie. Le vent soulève une page du carnet.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(songeant) ',
        text: '– Je pourrais continuer. Ajouter des points. Calculer des angles. Dessiner les distances.\n– Et petit à petit… créer une vraie carte.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– C’est comme ça qu’on a fait. Longtemps avant les satellites, les lasers et les drones.\n– Juste avec les yeux, la logique… et des triangles.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Tu crois que je pourrais cartographier tout l’étang ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(levant une pince vers l’horizon) ',
        text: '– L’étang… le monde… tout commence par trois points et une bonne question.',
      },
    ],
  },
  {
    id: 'scene9',
    title: 'Scène 9 : Un angle droit sans le mesurer ?',
    elements: [
      {
        type: 'scene',
        content: 'Scène 9 : Un angle droit sans le mesurer ?',
      },
      {
        type: 'text',
        content:
          'Hermie est accroupie sur une planche de bois. Elle essaie de tracer un angle droit à main levée. Hector la regarde en souriant.',
      },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg',
        position: 'personalized',
        disposition: 'w-full max-h-[40%]',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– C’est difficile de faire un angle droit parfait.\n– Mon œil me trompe. Et même avec un bâton, ça dévie toujours un peu.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– C’est pour ça qu’on utilise la réciproque du théorème de Pythagore.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(curieuse) ',
        text: '– La réciproque ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        richText: [
          '– Oui. Le théorème de Pythagore te dit que : Si un triangle est rectangle, alors ses côtés vérifient :',
          <br />,
          <LaTeX>{'a^2+b^2=c^2'}</LaTeX>,
          <br />,
          '– Mais la réciproque te dit : Si les côtés vérifient cette relation, alors le triangle est rectangle.',
        ],
      },
    ],
  },
  {
    id: 'scene9b',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hermie',
        richText: [
          '– Donc si je fais un triangle avec des côtés de 3, 4 et 5… comme dans mon problème initial…',
          <br />,
          '– Puisque que ',
          <LaTeX>{'3^2+4^2=5^2'}</LaTeX>,
          '…',
          <br />,
          '– C’est que l’angle entre les deux plus petits côtés est droit à coup sûr ?',
        ],
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Exactement. C’est pour ça que les charpentiers, les maçons, les bâtisseurs de temples, les artisans…\n– Utilisent le triangle 3-4-5 pour tracer des angles droits. Car en plus de former un angle droit, il est très simple.\n– On l’appelle un triplet Pythagoricien : trois nombres entiers vérifiant cette égalité. Il en existe une infinité, mais le triangle 3-4-5 est le plus simple.',
      },
      {
        type: 'text',
        content:
          'Hermie trace un triangle de côtés 3, 4 et 5 avec les nœuds de la ficelle. Elle vérifie avec son équerre de visée… c’est droit.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– C’est fou. Pas besoin d’angle, pas besoin d’outils particuliers, pas besoin de calculs compliqués.\n– Juste trois longueurs.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– C’est le pouvoir de la réciproque.\n– Et c’est ainsi qu’on a construit des murs droits, des cadrans solaires, des villes entières.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Je ne me serais jamais doutée que l’on puisse faire autant de chose avec des triangles.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Et bien plus encore.',
      },
    ],
  },
  {
    id: 'scene10',
    title: 'Scène finale : 3 points pour mesurer le monde',
    elements: [
      {
        type: 'scene',
        content: 'Scène finale : 3 points pour mesurer le monde',
      },
      {
        type: 'text',
        content:
          'Le nuit tombe. Hermie et Hector sont assis côte à côte sur une pierre plate. Le carnet est rempli de notes, de croquis, de formules. Hermie tient un petit bout de ficelle entre ses pattes.',
      },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg',
        position: 'personalized',
        disposition: 'w-full max-h-[40%]',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Finalement, c’était quoi la question au départ ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– “Comment mesurer la distance entre deux points.”\n– Une toute petite question.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Et voilà que j’ai rencontré Pythagore, Al-Kaashi, Thalès…\n– J’ai construit des triangles, estimé des angles, des longueurs…\n– Et même réussi à faire une carte.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Tu n’as pas juste trouvé une réponse.\n– Tu as compris comment quelques bonnes questions permettent de faire de grandes choses à partir de presque rien.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Et c’est ça, les mathématiques ?',
      },
    ],
  },
  {
    id: 'scene10b',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(doucement) ',
        text: '– Oui. Ce n’est pas seulement des chiffres et des formules… c’est surtout des chemins.',
      },
      {
        type: 'text',
        content:
          'Hermie referme son carnet et le serre contre elle. Dans le ciel, les premières étoiles apparaissent. On distingue vaguement trois d’entre elles qui forment un triangle.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(souriant) ',
        text: '– Allez, demain… on mesure les étoiles ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Avec plaisir, Capitaine.',
      },
    ],
  },
];

const HermieStoryFlexible = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight') nextPage();
      if (e.key === 'ArrowLeft') prevPage();
      if (e.key === 'f') toggleFullscreen();
      if (e.key === 'Escape') document.exitFullscreen?.();
      if (e.key === 'n') toggleDarkMode();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentPage, darkMode]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () =>
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  useEffect(() => {
    if (isReading) {
      const utterance = new SpeechSynthesisUtterance();
      const current = storyPages[currentPage];
      const text = current.elements
        .map((el) => el.content || el.text)
        .join(' ');
      utterance.text = text;
      utterance.lang = 'fr-FR';
      speechSynthesis.speak(utterance);
      utterance.onend = () => setIsReading(false);
    } else {
      speechSynthesis.cancel();
    }
  }, [isReading, currentPage]);

  const nextPage = () => {
    if (currentPage < storyPages.length - 1) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  const renderElement = (el, idx) => {
    switch (el.type) {
      case 'title':
        return (
          <h1
            key={idx}
            className="text-3xl text-slate-700 font-serif font-bold text-center my-4"
          >
            {el.content}
          </h1>
        );
      case 'subtitle':
        return (
          <h2 key={idx} className="text-xl text-center text-emerald-600 mb-2">
            {el.content}
          </h2>
        );
      case 'scene':
        return (
          <h3
            key={idx}
            className="text-xl text-left text-slate-900 font-bold mb-2"
          >
            {el.content}
          </h3>
        );
      case 'author':
        return (
          <p key={idx} className="text-center text-slate-500 mb-6">
            Par {el.content}
          </p>
        );
      case 'text':
        return (
          <p key={idx} className="mb-4 text-slate-700 italic leading-relaxed">
            {el.content}
          </p>
        );
      case 'dialogue':
        return (
          <div key={idx} className="mb-3">
            <strong className="text-emerald-700 mr-2">
              {el.character}{' '}
              <span className="text-slate-800 font-light">{el.didascalie}</span>{' '}
              :
            </strong>
            <span className="inline">
              {el.richText ? (
                el.richText.map((part, i) => (
                  <React.Fragment key={i}>{part}</React.Fragment>
                ))
              ) : (
                <span
                  dangerouslySetInnerHTML={{
                    __html: el.text.replace(/\n/g, '<br />'),
                  }}
                />
              )}
            </span>
          </div>
        );
      case 'image':
        return (
          <img
            key={idx}
            src={el.src}
            alt=""
            className={`rounded shadow mb-4 ${
              el.position === 'left'
                ? 'float-left w-1/2 mr-4'
                : el.position === 'right'
                ? 'float-right w-1/2 ml-4'
                : el.position === 'personalized'
                ? el.disposition ?? ''
                : 'w-full'
            }`}
          />
        );
      default:
        return null;
    }
  };

  const current = storyPages[currentPage];

  return (
    <div
      ref={containerRef}
      className={`${
        darkMode ? 'bg-gray-900 text-white' : 'bg-amber-50 text-black'
      } flex flex-col w-full h-full`}
    >
      {!isFullscreen && (
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link
              to="/stories"
              className="flex items-center space-x-2 text-slate-600 dark:text-white hover:text-emerald-600 transition-colors"
            >
              <ArrowLeft size={20} />
              <span>Retour aux histoires</span>
            </Link>

            <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-300">
              <div className="flex items-center space-x-1">
                <Clock size={16} />
                <span>15 min</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users size={16} />
                <span>Collège</span>
              </div>
              <div className="flex items-center space-x-1">
                <Star size={16} className="text-yellow-500" />
                <span>4.8</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={toggleDarkMode}
                className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="fixed top-20 right-4 z-20 flex flex-col space-y-2">
        <button
          onClick={toggleFullscreen}
          className="bg-white/90 hover:bg-white text-slate-600 hover:text-emerald-600 p-2 rounded-lg shadow-lg"
          title="Plein écran (F)"
        >
          {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
        </button>
        <button
          onClick={() => setIsReading(!isReading)}
          className="bg-white/90 hover:bg-white text-slate-600 hover:text-emerald-600 p-2 rounded-lg shadow-lg"
          title="Narration"
        >
          {isReading ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        <div className="relative">
          <details className="bg-white text-slate-600 rounded-lg shadow-lg overflow-hidden">
            <summary className="cursor-pointer p-2 flex items-center space-x-1">
              <List size={18} />
              <span>Scènes</span>
            </summary>
            <div className="max-h-60 overflow-y-auto">
              {storyPages
                .filter((p) => p.title && p.title.trim() !== '')
                .map((p, i) => (
                  <button
                    key={p.id}
                    onClick={() => setCurrentPage(i)}
                    className={`w-full text-left px-4 py-2 hover:bg-emerald-100 ${
                      i === currentPage ? 'bg-emerald-200 font-semibold' : ''
                    }`}
                  >
                    {p.title}
                  </button>
                ))}
            </div>
          </details>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-6">
        <div
          className="relative h-full max-w-[90vw] max-h-[90vh] bg-white white:bg-gray-800 shadow-xl rounded-lg p-6 overflow-y-auto"
          style={{ aspectRatio: '3 / 4' }}
        >
          {current.elements.map((el, idx) => renderElement(el, idx))}
          {currentPage !== 0 && (
            <div className="w-full text-center absolute bottom-2 left-1/2 transform -translate-x-1/2 text-sm text-slate-500">
              {(() => {
                // Trouve le titre le plus proche vers l'arrière
                const previousTitle =
                  storyPages
                    .slice(0, currentPage + 1) // inclut la page actuelle
                    .reverse()
                    .find((p) => p.title && p.title.trim() !== '')?.title ?? '';

                return previousTitle ? (
                  <>
                    <span className="font-semibold">{previousTitle}</span> —
                    Page {currentPage}
                  </>
                ) : (
                  <>Page {currentPage}</>
                );
              })()}
            </div>
          )}
        </div>

        {!isFullscreen && (
          <div className="flex space-x-4 mt-4">
            <button
              onClick={prevPage}
              disabled={currentPage === 0}
              className="flex items-center px-4 py-2 bg-white white:bg-slate-700 rounded shadow hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-50"
            >
              <ArrowLeft size={16} />
            </button>
            <span className="text-slate-600 dark:text-slate-800">
              Page {currentPage + 1} / {storyPages.length}
            </span>
            <button
              onClick={nextPage}
              disabled={currentPage === storyPages.length - 1}
              className="flex items-center px-4 py-2 bg-white white:bg-slate-700 rounded shadow hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-50"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default HermieStoryFlexible;
