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
        src: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1755435349/Trou_Noir_2_ytft06.jpg',
        position: 'full',
      },
      { type: 'title', content: "Un monstre venu de l'espce" },
      {
        type: 'subtitle',
        content:
          'Partez à la chasse aux objets les plus mystérieux de notre unvivers',
      },
      { type: 'author', content: 'Pierre Segarra' },
    ],
  },
  {
    id: 'scene1',
    title: 'Scène 1 : Un monstre venu de l’espace',
    elements: [
      { type: 'scene', content: 'Scène 1 : Un monstre venu de l’espace' },
      {
        type: 'text',
        content:
          'C’est le soir d’Halloween. Hermie, Gumpy et plusieurs amis sont assis en cercle autour d’un feu de camp. Les flammes dansent et projettent de longues ombres tremblantes sur les troncs. Le ciel clair regorge d’étoiles, et une brise légère fait crépiter le feu. Les uns après les autres, ils se racontent des histoires effrayantes, tout en grillant des chamallows sur des brindilles.',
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
        text: '– Je crois que c’est à ton tour Gumpy…',
      },
    ],
  },
  {
    id: 'scene1b',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Gumpy',
        didascalie: '(s’avançant un peu, prenant une voix grave) ',
        text: '– Approchez-vous bien des flammes, car cette histoire vous donnera des sueurs froides…\n\n« Levez les yeux vers les étoiles… Que voyez-vous ? La Lune éclairant notre campement ? Des étoiles étincelantes ? Peut-être même quelques étoiles filantes à l’occasion ? C’est magnifique n’est-ce pas ? Mais… dernière cette danse infinie de lumière… caché dans l’immensité du ciel obscur… un monstre gigantesque… avalant tout ce qui existe sur son passage.\n\nUne entité plus d’un milliard de fois plus grande que notre étang. Lorsqu’il vous tient… plus rien ne peut plus vous sauver. Ni toi, Hermie, avec ta carapace, ni Nelly avec ses ailes rapides, ni même une étoile filante traversant l’espace à toute allure ne peuvent espérer s’enfuir. La définition même des ténèbres, car la lumière et la couleur elles-mêmes ne peuvent espérer s’en échapper.\n\nIl est là… quelque part au-dessus de nos têtes à tous… se rapprochant… sans émettre le moindre son, le moindre signe de sa présence… Si vous le voyez… alors il est déjà trop tard… Où le temps n’a plus de sens… vous serez prisonniers d’un ventre infini pour l’éternité… »',
      },
    ],
  },
  {
    id: 'scene1c',
    title: '',
    elements: [
      {
        type: 'text',
        content:
          'Un silence lourd tombe. Hermie, hypnotisée par le ciel, laisse tomber son chamallow dans les braises. Même Gumpy, pourtant fier de son récit, semble mal à l’aise, comme s’il doutait lui-même. Est-ce un fabuleux jeu d’acteur ou une véritable inquiétude d’un monstre bien réel ?\nAprès une minute dont le seul bruit était celui des braises faiblissantes, Hermie finis par prononcer quelques mots.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Merci Gumpy… c’était… la dernière histoire de la soirée.\n– Si vous arrivez à trouver le sommeil après ça… bonne nuit.',
      },
      {
        type: 'text',
        content:
          'Tandis que les uns après les autres tous s’endormirent, Hermie s’allonge les yeux fixés vers les étoiles. Les questions se bousculent… peut-il réellement exister un tel « monstre » ? capturer la lumière et le temps, vraiment ? C’est décidé : demain, elle ira trouver Hector.',
      },
    ],
  },
  {
    id: 'scene2',
    title: 'Scène 2 : Le mystère du monstre',
    elements: [
      { type: 'scene', content: 'Scène 2 : Le mystère du monstre' },
      {
        type: 'text',
        content:
          'Le soleil se lève timidement sur l’étang. Une brume légère flotte encore au-dessus de l’eau, comme un rêve qui hésite à se dissiper. Hermie n’a presque pas dormi. Elle se faufile à travers les roseaux, son carnet serré contre elle.\nElle trouve Hector tout juste réveillé, préparant une infusion à base d’algues.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(essoufflée, sans même saluer Hector) ',
        text: '– Hector ! Dis-moi… est-ce que les monstres venus du ciel… ça existe vraiment ?',
      },
      {
        type: 'text',
        content: 'En douceur, Hector tend un bol d’infusion à Hermie.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(amusé) ',
        text: '– Bonjour à toi aussi, Hermie.\n– Des monstres du ciel, dis-tu ? Voilà une bien étrange question pour un matin d’automne.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(s’asseyant à côté de lui avec son bol) ',
        text: '– Gumpy en a parlé hier soir au feu de camp… Un monstre si énorme, qu’il avale même la lumière. Il a dit qu’il se cachait là-haut, dans le ciel, et qu’on ne pouvait rien faire s’il nous attrapait.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(souriant doucement) ',
        text: '– Ah, ce monstre qui dévore même la lumière… J’ai bien ma petite idée sur ce qu’il voulait décrire.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(mi-curieuse, mi-inquiète) ',
        text: '– Tu veux dire… qu’il existe vraiment ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Oh oui. Et il n’a rien d’un monstre. On l’appelle un trou noir.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(plissant les yeux) ',
        text: '– Un trou ? Comme un terrier ?',
      },
    ],
  },
  {
    id: 'scene2b',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(riant légèrement) ',
        text: '– Pas tout à fait. Un trou noir est une région de l’espace où la gravité est si forte, que rien – pas même la lumière – ne peut s’en échapper.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Avaler la lumière…\n– Mais… comment est-ce possible ? C’est la chose la plus rapide de l’univers !',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– C’est justement pour ça que ces « monstres » sont si fascinant. Leur gravité déforme tout autour d’eux, même le chemin que suit la lumière.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(grattant sa tête, concentrée) ',
        text: '– Donc… ce n’est pas un monstre, mais une sorte de piège de la nature ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– On peut le voir comme ça. Ce n’est pas un être vivant, ni un gouffre magique. C’est une conséquence des lois de l’univers.\n– Mais je te l’accorde… c’est peut-être le phénomène le plus mystérieux et l’un des plus effrayant de l’univers.',
      },
      {
        type: 'text',
        content:
          'Hermie regarde en direction du ciel. Dans son imagination, le bleu du jour s’effaçait peu à peu, avalé par une ombre géante. Le soleil disparaissait à son tour, puis la Lune, puis tout le reste…',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(à mi-voix) ',
        text: '– Si même la lumière ne peut pas s’enfuir… comment peut-on le voir ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(amusé) ',
        text: '– Voilà une excellente question, Hermie. Peut-être que c’est par là qu’il faut commencer notre enquête. Et si on partait à la chasse au monstre ?',
      },
      {
        type: 'text',
        content:
          'Après avoir terminé leur infusion d’algues, Hector met son chapeau de paille et se lève.',
      },
    ],
  },
  {
    id: 'scene2c',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Allons-y. Si nous voulons comprendre ce qu’est vraiment un trou noir, il va falloir le visualiser autrement que comme une simple histoire de monstre.\n– Et il va nous falloir un expert du sujet.',
      },
      {
        type: 'text',
        content:
          'Hermie le suit, curieuse et un peu nerveuse, alors que le soleil commence à percer la brume.',
      },
    ],
  },
  {
    id: 'scene3',
    title: 'Scène 3 : L’observateur du ciel',
    elements: [
      { type: 'scene', content: 'Scène 3 : L’observateur du ciel' },
      {
        type: 'text',
        content:
          'Hermie avance prudemment derrière Hector sur un petit sentier longeant l’étang. Des feuilles jaunies tombent doucement, formant des spirales dans l’air avant de se déposer sur l’eau.',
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
        didascalie: '(curieuse) ',
        text: '– Alors, où allons-nous ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Voir quelqu’un qui connaît mieux que quiconque les secrets du ciel. En espérant qu’il ne soit pas allé dormir…',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(intriguée) ',
        text: '– Dormir ? Mais… c’est le matin…',
      },
      {
        type: 'text',
        content:
          'Hector s’arrête devant le Grand Arbre. Un peu plus haut, sur une branche, se tient Kerros, un grand hibou aux plumes argentées.',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        didascalie: '(d’une voix grave et posée) ',
        text: '– Bonjour, voyageur du matin.\n– Qu’est-ce qui vous amène de si bonne heure ?',
      },
    ],
  },
  {
    id: 'scene3b',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(levant son chapeau en signe de salut) ',
        text: '– Cher Kerros, bien le bonjour.\n– Accepterais-tu de partager tes connaissances avec nous au sujet de monstres dans le ciel ?',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        didascalie: '(intrigué) ',
        text: '– Des monstres dites-vous…',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Les trous noirs ! Nous aimerions en savoir plus sur les trous noirs…',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Voilà un sujet des plus intéressant…',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Alors vous les connaissaient ? Vous en avez vu de près ?',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        didascalie: '(en riant) ',
        text: '– Mes ailes ne me portent pas si loin. Mais je crois qu’un petit détour par l’étang nous aidera à comprendre.',
      },
      {
        type: 'text',
        content:
          'Kerros déploie ses ailes et descend en planant, se posant sur une racine au bord de l’eau. Le calme de la surface reflète le ciel.',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Hector, mon ami, peux-tu attraper ce bâton et créer un petit tourbillon à la surface de l’eau ?',
      },
      {
        type: 'text',
        content:
          'Hector attrape le bâton et commence à l’agiter dans l’eau. Un petit tourbillon se forme.',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Vois-tu, Hermie… pour comprendre les trous noirs, il faut d’abord comprendre comment fonction la gravité.\n– Regarde, au départ, la surface de l’eau était paisible. Sans courant, tout reste en place – tranquille et immobile.\n– Maintenant, que se passe-t-il si un objet se trouve proche du tourbillon ?',
      },
    ],
  },
  {
    id: 'scene3c',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Il va être attiré par le tourbillon… comme la Terre nous attire ?',
      },
      {
        type: 'text',
        content:
          'Hermie ramasse une brindille et la dépose proche du tourbillon. La brindille se fait peu à peu comme aspirer.',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– C’est presque ça. La brindille se dirige vers le tourbillon, mais pas parce que celui-ci l’attire, mais parce qu’elle suit le courant qui lui se dirige vers le centre du tourbillon.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Alors la Terre ne nous attire pas… on est porté par un courant dirigé vers son centre !',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Un courant que l’on appelle la courbure de l’espace-temps.',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Tout à fait !',
      },
      {
        type: 'text',
        content:
          'La brindille se met à tourner de plus en plus vite, jusqu’à disparaître dans une minuscule spirale d’écume.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Regardez ! Il accélère ! Au centre, le courant est plus fort.\n– Est-ce que c’est pareil pour la gravité ?',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Très bonne observation.\n– En effet, en se rapprochant du centre de la Terre, il devient plus difficile de s’en éloigner.\n– Un trou noir est une région de l’espace ou le « courant » est si fort qu’il entraîne tout avec lui.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Même la lumière ?',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Même la lumière.',
      },
    ],
  },
  {
    id: 'scene3c',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Contrairement à ce que pensait Gumpy, il ne s’agit pas d’un monstre.\n– C’est un phénomène naturel, le résultat de conditions très, très intenses.',
      },
      {
        type: 'text',
        content:
          'La brise du matin s’intensifie, brouillant la surface de l’étang et effaçant lentement le tourbillon. Hermie frissonne, partagée entre crainte et fascination.',
      },
    ],
  },
  {
    id: 'scene4',
    title: 'Scène 4 : La naissance du monstre',
    elements: [
      {
        type: 'scene',
        content: 'Scène 4 : La naissance du monstre',
      },
      {
        type: 'text',
        content:
          'En voyant le tourbillon disparaître, elle repense à la façon dont il s’est formé. C’était Hector en agitant un bâton dans l’eau.',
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
        text: '– Comment un trou noir se forme ? J’ai du mal à imaginer Hector remuer l’espace avec un bâton cosmique.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Ce qui est sûr, c’est qu’il me faudrait bien plus qu’une infusion d’algues pour réussir un tel exploit…',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        didascalie: '(en riant) ',
        text: '– C’est vrai. La formation des trous noirs est bien différente.\n– Sur Terre, tout – nous, les pierres, le sol, même le vent – est attiré vers son coeur.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Alors… elle devrait se comprimer, comme un fruit que l’on écrase ?',
      },
    ],
  },
  {
    id: 'scene4b',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Oui. Mais, il y a d’autres forces qui s’y opposent.\n– La principale, c’est une force de pression qui peut être liée à la rigidité des matériaux et aux gaz dans le cas des planètes gazeuses.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Et pour le Soleil ?',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Dans le cas des étoiles, comme le Soleil, il y a également des forces de pression engendrées par des réactions nucléaires très intenses.\n– La Terre et le Soleil sont stables. Les forces de pression compensent parfaitement la contraction.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Cependant… la réserve d’énergie des étoiles n’est pas illimitée.',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– C’est exact.\n– Lorsqu’une étoile consomme toute son énergie, elle ne peut plus lutter contre son propre poids.\n– Elle s’effondre alors sur elle-même, compressant toute la matière dans un espace plus petit, jusqu’à ce qu’une autre force s’y oppose.\n– Mais parfois, si la masse de l’étoile est suffisamment importante, aucune force connue ne peut rivaliser. Toute l’étoile s’effondre en un espace minuscule : un trou noir naît.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(inquiète) ',
        text: '– Notre Soleil pourrait alors devenir un trou noir ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Rassure-toi, Hermie. Notre Soleil est une petite étoile, il n’est pas assez massif pour ça.\n– Et même s’il l’était, ce ne serait pas avant quelques milliards d’années.',
      },
    ],
  },
  {
    id: 'scene4c',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(se laissant tombée assise) ',
        text: '– Ouf !\n– On n’a pas besoin de faire nos valises pour trouver un étang plus sûr…',
      },
    ],
  },
  {
    id: 'scene5',
    title: 'Scène 5 : Le piège de la lumière',
    elements: [
      { type: 'scene', content: 'Scène 5 : Le piège de la lumière' },
      {
        type: 'text',
        content:
          'Le ciel s’obscurcit un instant. Hermie observe le reflet du Soleil dans l’étang, adouci par un nuage solitaire.',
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
        didascalie: '(pensivement) ',
        text: '– Je comprends pourquoi on l’appelle un trou noir.\n– La lumière suit une trajectoire qui l’amène au centre. Et une fois dedans… elle ne peut plus ressortir.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Ce qui veut dire qu’elle ne peut donc par arriver jusqu’à nos yeux.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(tournant la tête vers Kerros) ',
        text: '– Mais alors… comment peut-on observer quelque chose que l’on ne peut pas voir ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(perplexe) ',
        text: '– C’est vrai ça ! Comment ?\n– À ma connaissance aucune information ne se déplace plus vite que la lumière.',
      },
    ],
  },
  {
    id: 'scene5b',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Vous avez raison. On ne peut pas les voir directement… mais on peut observer ses effets.\n– Il existe une frontière du trou noir : une distance à partir de laquelle la lumière est prisonnière.\n– Passé cette limite, c’est l’inconnu…, le mystère…\n– On l’appelle l’horizon des évènements.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Je pense savoir où tu veux en venir…\n– À l’extérieur de cette frontière, la lumière parvient à s’échapper, mais elle subit tout de même la gravité du trou noir.',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        didascalie: '(souriant) ',
        text: '– Excellente intuition, mon ami.\n– Autour du trou noir, les rayons de lumière sont déviés, pliés, courbés. La lumière est prise dans une danse folle.\n– À proximité de l’horizon, elle peut même faire plusieurs tours.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(fascinée) ',
        text: '– Comme la Lune qui tourne autour de la Terre ?',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Tout à fait.\n– C’est une sorte orbite de lumière.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(ouvrant grand les yeux) ',
        text: '– Alors le trou noir est au centre… totalement sombre… mais autour, plein de lumière ?',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        didascalie: '(hochant la tête) ',
        text: '– Un anneau incandescent où la matière tourne, s’échauffe et s’enflamme avant d’être avalée.\n– C’est le disque d’accrétion.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– C’est comme si la matière criait sa dernière lumière avant de plonger dans l’ombre.',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Ce disque est si chaud qu’il brille plus que mille soleils.\n– Puis, soudain… plus rien. Le silence. Le noir absolu.',
      },
    ],
  },
  {
    id: 'scene5c',
    title: '',
    elements: [
      {
        type: 'text',
        content:
          'Au même moment, un rayon de soleil perça les nuages, faisant scintiller la surface de l’eau. Hermie ouvre son carnet et imagine un trou noir. Elle note les mots « effondrement », « gravité », « lumière », « horizon », « mystère ».',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Ça doit être un beau spectacle… vu d’assez loin.',
      },
    ],
  },
  {
    id: 'scene6',
    title: 'Scène 6 : Où va le temps ?',
    elements: [
      { type: 'scene', content: 'Scène 6 : Où va le temps ?' },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg',
        position: 'personalized',
        disposition: 'w-full max-h-[40%]',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Dans son histoire, Gumpy disais que… le temps n’avait pas plus de sens.\n– Qu’est-ce que ça veut dire ?',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Dans l’univers, tout se déplace, dans l’espace et aussi dans le temps : les arbres, les tortues, la lumière, …\n– Nous venons d’un passé et nous nous dirigeons vers un futur.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Alors… est-ce que Gumpy voulait dire qu’il n’y a ni passé, ni futur dans un trou noir ?\n– C’est possible, ça ?',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Il y a bien un passé et un futur.\n– Je pense que Gumpy a voulu donner plus de profondeur à son histoire.',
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
        text: '– C’est une bonne nouvelle ! Même si on tombe dans un trou noir, on a toujours un futur.',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Oui, Hector. Mais n’oublie pas : une fois l’horizon franchi, ton futur te conduit inévitablement vers le centre.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Alors… c’est une chute sans retour ?',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Tout droit dans l’estomac du monstre.\n– Aucun autre destin possible, même avec le plus puissant des vaisseaux spatiaux.',
      },
      {
        type: 'text',
        content:
          'Un frisson parcourt la carapace d’Hermie. Est-ce le retour de la vision d’un monstre tout puissant ou le passage d’une brise d’automne ?',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Je n’ai pas vraiment envie qu’il m’attrape…\n– Et si, malgré tout, je trébuche et tombe dans un trou noir. Qu’est-ce que je verrais ?',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Tout dépend du point de vue.\n– Pour Hector et moi, restés suffisamment loin du trou noir, La lumière que tu renverrais mettrait de plus en plus de temps à arriver jusqu’à nous.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Nous te verrions tomber… pour l’éternité.\n– Comme figée à l’horizon, sans jamais le franchir.',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Mais pour toi, Hermie, ce serait tout le contraire.\n– Tu verrais l’univers en accéléré… le monde s’emballerait… les étoiles vieilliraient en un clin d’œil… les galaxies faneraient comme des fleurs pressées par le temps.',
      },
    ],
  },
  {
    id: 'scene6c',
    title: '',
    elements: [
      {
        type: 'text',
        content:
          'Hermie reste silencieuse un instant. Quelques feuilles tombent doucement sur l’eau. Hermie les regarde dans les dernières brumes du matin. Elle ouvre à nouveau son carnet et ajoute un mot à la liste : « temps ».',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(à voix basse) ',
        text: '– Alors… les trous noirs déforment non seulement la lumière… mais aussi le temps.\n– C’est comme si… ils dévoraient même les instants.',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Oui, Hermie.\n– Là où l’espace se tord, le temps se plie.\n– Et l’un ne peut exister sans l’autre.',
      },
      {
        type: 'text',
        content: 'Kerros ouvre grand les ailes, comme pour s’étirer.',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Il se fait tard pour moi. Il est temps que j’aille dormir.\n– Que diriez-vous de me rejoindre ici-même, à la nuit tombée, pour observer ce ciel qui a encore tant de mystère à nous révéler ?',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(très enthousiaste) ',
        text: '– Avec grand plaisir !\n– Peut-être même que l’on apercevra un trou noir…',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Je serais présent également. Je vais préparer de l’infusion d’algues pour l’occasion.',
      },
    ],
  },
  {
    id: 'scene10',
    title: 'Scène finale : Du monstre au mystère',
    elements: [
      {
        type: 'scene',
        content: 'Scène finale : Du monstre au mystère',
      },
      {
        type: 'text',
        content:
          'La nuit est tombée sur l’étang. L’eau, telle un miroir, reflète la Lune et les branches sombres du Grand Arbre. Les grillons chantent, et l’on entend le craquement irrégulier des branches.',
      },
      {
        type: 'text',
        content:
          'Hermie, Hector et Kerros sont installés côte à côte sur une souche. Plus haut, les étoiles se multiplient.',
      },
      {
        type: 'image',
        src: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg',
        position: 'personalized',
        disposition: 'w-full max-h-[40%]',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        didascalie: '(levant la tête vers le ciel nocturne) ',
        text: '– Voilà le moment que je préfère.\n– Quand la forêt s’endort et que le ciel s’éveille.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(suivant son regard) ',
        text: '– C’est magnifique… On dirait que les étoiles flottent sur un océan sans fin.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(avec un petit sourire) ',
        text: '– Et quelque part, dans cet océan, se cachent nos fameux trous noirs.',
      },
    ],
  },
  {
    id: 'scene10b',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Ils me font penser au vent.\n– Comment savoir qu’ils existent ?\n– On ne peut pas le voir, mais on peut observer ses effets : les feuilles qui bougent, les rides sur l’eau, les branches qui craquent.\n– Pour les trous noirs, c’est la même chose : on ne voit pas le monstre, mais on voit la danse qu’il impose à son entourage.',
      },
      {
        type: 'text',
        content:
          'Hermie sirote une gorgée de son infusion pour se réchauffer son carnet sur les genoux. Elle observe une étoile scintillante, un peu plus brillante que les autres.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        text: '– Une danse céleste avec un partenaire invisible.',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Un jour… peut-être découvrirons-nous le plus grand secret garder au-delà de son horizon.',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie: '(intrigué) ',
        text: '– De quoi parles-tu, Kerros ?',
      },
      {
        type: 'text',
        content: 'Hermie tourne la tête vers Kerros attendant sa réponse.',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– De la singularité qui se trouve en son cœur.\n– Une région où toutes nos lois s’effondrent.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(inquiète et fascinée) ',
        text: '– Tu veux dire… que toutes les formules que j’apprends… ne fonctionnent pas là-bas ?',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Disons simplement qu’elles atteignent leurs limites.\n– La solution pour les unifier se trouve peut-être là-haut… dans une singularité.',
      },
    ],
  },
  {
    id: 'scene10c',
    title: '',
    elements: [
      {
        type: 'dialogue',
        character: 'Hector',
        didascalie:
          '(en voyant Kerros plongé dans un imaginaire comme s’il cherchait cette solution) ',
        text: '– Unifier toute la physique… ce serait réunir les langages de la nature… expliquer tout du plus petit des atomes aux plus grandes des galaxies et peut-être même l’origine de notre univers.',
      },
      {
        type: 'text',
        content:
          'À ce moment, une étoile filante traverse le ciel à vive allure. Au loin, une voix résonne…',
      },
      {
        type: 'dialogue',
        character: 'Gumpy',
        didascalie: '(en criant) ',
        text: '– AAAAAH ! Le monstre arrive ! Il va nous manger !',
      },
      {
        type: 'dialogue',
        character: 'Hector',
        text: '– Je ferais mieux d’aller voir ce cher Gumpy…\n– Un grand merci à toi Kerros pour ce voyage.',
      },
      {
        type: 'text',
        content: 'Hector se lève et se lance à la recherche de Gumpy.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(à voix basse, les yeux brillants) ',
        text: '– Ce n’est pas un monstre… c’est un mystère.',
      },
      {
        type: 'dialogue',
        character: 'Hermie',
        didascalie: '(à voix haute) ',
        text: '– Je pense que je vais aller dormir maintenant. Il faut des forces pour percer les mystères de l’univers.\n– Merci, Kerros.',
      },
      {
        type: 'dialogue',
        character: 'Kerros',
        text: '– Bonne nuit, jeune exploratrice du cosmos. Ce fut un plaisir.\n– Et n’oublie jamais : même dans l’obscurité la plus totale, il y a toujours quelque chose à observer.',
      },
      {
        type: 'text',
        content: 'Au-dessus d’eux, les étoiles semblent les écouter.',
      },
      {
        type: 'text',
        content:
          'Hermie se lève à son tour, prend son carnet et sourit. Elle ne craint plus le monstre du ciel. Elle l’imagine désormais comme une énigme magnifique cachée entre les étoiles.',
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
