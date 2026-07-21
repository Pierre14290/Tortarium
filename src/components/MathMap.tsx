import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as d3 from 'd3';

interface MathNode {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: 'N0' | 'N1' | 'N2' | 'N3' | 'N4';
  size?: number;
  img1?: string;
  img2?: string;
  explorerLink?: string;
}

interface MathLink {
  source: string;
  target: string;
  distance?: number; // Nouvelle propriété pour la distance personnalisée
}

const MathMap: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const navigate = useNavigate();
  const [tooltip, setTooltip] = useState({
    content: '',
    x: 0,
    y: 0,
    visible: false,
  });

  const [currentLevel, setCurrentLevel] = useState<
    'N0' | 'N1' | 'N2' | 'N3' | 'N4'
  >('N0');
  const [currentRoot, setCurrentRoot] = useState<string>('cartographie');

  const nodes: MathNode[] = [
    {
      id: 'cartographie',
      name: 'Univers mathématique',
      description: '',
      level: 'N0',
      size: 200,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753950830/Trou_Noir_kmqacv.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753950830/Trou_Noir_kmqacv.png',
    },
    {
      id: 'algebre',
      name: 'Algèbre',
      description: 'Groupes, corps, anneaux...',
      parentId: 'cartographie',
      level: 'N1',
      size: 300,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1755030892/Galaxie_5_nqysvh.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756476220/Trou_Noir_2_nbsrd4.png',
    },
    {
      id: 'analyse',
      name: 'Analyse',
      description: 'Fonctions, limites, dérivées...',
      parentId: 'cartographie',
      level: 'N1',
      size: 200,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1755030486/Galaxie_2_ayfupb.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756476215/Trou_Noir_1_pqr26h.png',
      explorerLink: '/domaine/analyse',
    },
    {
      id: 'cacul_differentiel',
      name: 'Calcul différentiel',
      description: '',
      parentId: 'analyse',
      level: 'N2',
      size: 120,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756477714/%C3%89toile_4_hgzkgw.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756477714/%C3%89toile_4_hgzkgw.png',
    },
    {
      id: 'cacul_integral',
      name: 'Calcul intégral',
      description: '',
      parentId: 'analyse',
      level: 'N2',
      size: 120,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756477722/%C3%89toile_1_nce6ds.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756477722/%C3%89toile_1_nce6ds.png',
    },
    {
      id: 'series_suites',
      name: 'Séries et suites',
      description: '',
      parentId: 'analyse',
      level: 'N2',
      size: 120,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756477728/%C3%89toile_2_uem1kp.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756477728/%C3%89toile_2_uem1kp.png',
    },
    {
      id: 'equations_differentielles',
      name: 'Équations différentielles',
      description: '',
      parentId: 'analyse',
      level: 'N2',
      size: 150,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753956688/Soleil_at3j7l.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753956688/Soleil_at3j7l.png',
      explorerLink: '/domaine/analyse',
    },
    {
      id: 'equations_differentielles_ordre_1',
      name: 'Linéaires du premier ordre',
      description: '',
      parentId: 'equations_differentielles',
      level: 'N3',
      size: 100,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756199007/Plan%C3%A8te_1_oub86c.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756199007/Plan%C3%A8te_1_oub86c.png',
      explorerLink: '/maths/equa_diff_ordre_1',
    },
    {
      id: 'equations_differentielles_ordre_2',
      name: 'Linéaires du deuxième ordre',
      description: '',
      parentId: 'equations_differentielles',
      level: 'N3',
      size: 100,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756202548/Plan%C3%A8te_2_xax5re.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756202548/Plan%C3%A8te_2_xax5re.png',
    },
    {
      id: 'equations_differentielles_ordre_n',
      name: "Linéaires d'odre n",
      description: '',
      parentId: 'equations_differentielles',
      level: 'N3',
      size: 100,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756202549/Plan%C3%A8te_3_x6ioks.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756202549/Plan%C3%A8te_3_x6ioks.png',
    },
    {
      id: 'fondement',
      name: 'Fondement',
      description: '',
      parentId: 'cartographie',
      level: 'N1',
      size: 200,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1755030903/Galaxie_4_np4xhi.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756476247/Trou_Noir_3_x0cl69.png',
    },
    {
      id: 'geometrie',
      name: 'Géométrie',
      description: '',
      parentId: 'cartographie',
      level: 'N1',
      size: 200,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756203271/Galaxie_7_yqxkxf.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756477153/Trou_Noir_6_ggrx1x.png',
    },
    {
      id: 'probastat',
      name: 'Probabilités-Statistiques',
      description: '',
      parentId: 'cartographie',
      level: 'N1',
      size: 200,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1755030897/Galaxie_3_ae67k6.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756476227/Trou_Noir_4_yaic8p.png',
    },
    {
      id: 'mathsdiscretes',
      name: 'Mathématiques Discrètes',
      description: '',
      parentId: 'cartographie',
      level: 'N1',
      size: 200,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1755030903/Galaxie_4_np4xhi.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756477148/Trou_Noir_5_rdt2dq.png',
    },
    {
      id: 'mathsappliquees',
      name: 'Mathématiques Appliquées',
      description: '',
      parentId: 'cartographie',
      level: 'N1',
      size: 200,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1755030913/Galaxie_6_ryzsfr.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1756477143/Trou_Noir_7_wabyvy.png',
    },
    {
      id: 'algebre_lineaire',
      name: 'Algèbre linéaire',
      description: '',
      parentId: 'algebre',
      level: 'N2',
      size: 120,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753956688/Soleil_at3j7l.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753956695/Mars_xpw2fl.png',
    },
    {
      id: 'algebre_abstraite',
      name: 'Algèbre abstraite',
      description: '',
      parentId: 'algebre',
      level: 'N2',
      size: 120,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753956688/Soleil_at3j7l.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753956695/Mars_xpw2fl.png',
    },
    {
      id: 'theorie_groupes',
      name: 'Théorie des groupes',
      description: '',
      parentId: 'fondement',
      level: 'N2',
      size: 120,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753956688/Soleil_at3j7l.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753956695/Mars_xpw2fl.png',
    },
    {
      id: 'tansformees_signaux',
      name: 'Transformées et signaux',
      description: '',
      parentId: 'mathsappliquees',
      level: 'N2',
      size: 120,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753956688/Soleil_at3j7l.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753956695/Mars_xpw2fl.png',
    },
    {
      id: 'Laplace',
      name: 'Transformée de Laplace',
      description: '',
      parentId: 'tansformees_signaux',
      level: 'N3',
      size: 120,
      img1: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753956695/Mars_xpw2fl.png',
      img2: 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753956695/Mars_xpw2fl.png',
    },
  ];

  // Liens avec distances personnalisées
  const links: MathLink[] = [
    { source: 'cartographie', target: 'algebre', distance: 250 },
    { source: 'cartographie', target: 'analyse', distance: 270 },
    { source: 'analyse', target: 'cacul_differentiel', distance: 200 },
    { source: 'analyse', target: 'cacul_integral', distance: 250 },
    { source: 'analyse', target: 'series_suites', distance: 220 },
    { source: 'analyse', target: 'equations_differentielles', distance: 300 },
    {
      source: 'equations_differentielles',
      target: 'equations_differentielles_ordre_1',
      distance: 180,
    },
    {
      source: 'equations_differentielles',
      target: 'equations_differentielles_ordre_2',
      distance: 200,
    },
    {
      source: 'equations_differentielles',
      target: 'equations_differentielles_ordre_n',
      distance: 210,
    },
    { source: 'cartographie', target: 'fondement', distance: 310 },
    { source: 'cartographie', target: 'geometrie', distance: 210 },
    { source: 'cartographie', target: 'probastat', distance: 200 },
    { source: 'cartographie', target: 'mathsdiscretes', distance: 300 },
    { source: 'cartographie', target: 'mathsappliquees', distance: 370 },
    { source: 'algebre', target: 'theorie_groupes', distance: 190 },
    { source: 'tansformees_signaux', target: 'Laplace', distance: 160 },
  ];

  useEffect(() => {
    if (!svgRef.current) return;
    d3.select(svgRef.current).selectAll('*').remove();

    const width = window.innerWidth;
    const height = window.innerHeight;

    const svg = d3
      .select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', [0, 0, width, height]);

    const group = svg.append('g').attr('class', 'graph-group');

    const visibleNodes = nodes.filter((n) => {
      if (currentLevel === 'N0') return n.level === 'N0' || n.level === 'N1';
      return n.id === currentRoot || n.parentId === currentRoot;
    });

    const visibleLinks = links.filter(
      (l) =>
        visibleNodes.find((n) => n.id === l.source) &&
        visibleNodes.find((n) => n.id === l.target)
    );

    // Fonction pour déterminer quelle image utiliser selon le niveau
    const getImageForNode = (node: MathNode): string => {
      if (currentLevel === 'N0') {
        // Au niveau N0, tous les nœuds utilisent img1
        return node.img1 || getDefaultImage(node.level);
      } else {
        // Si le nœud est le root actuel (niveau Ni), il utilise img2
        // Sinon (niveau Ni+1), il utilise img1
        if (node.id === currentRoot) {
          return node.img2 || getDefaultImage(node.level);
        } else {
          return node.img1 || getDefaultImage(node.level);
        }
      }
    };

    // Fonction de fallback pour les images par défaut
    const getDefaultImage = (level: string): string => {
      switch (level) {
        case 'N0':
          return 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753950830/Trou_Noir_kmqacv.png';
        case 'N1':
          return 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753950260/Image1_zjtiif.png';
        case 'N2':
          return 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753956688/Soleil_at3j7l.png';
        default:
          return 'https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753956695/Mars_xpw2fl.png';
      }
    };

    const simulation = d3
      .forceSimulation(visibleNodes as any)
      .force(
        'link',
        d3
          .forceLink(visibleLinks)
          .id((d: any) => d.id)
          .distance((d: any) => d.distance || 270) // Utilise la distance personnalisée ou 270 par défaut
      )
      .force('charge', d3.forceManyBody().strength(-500))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(100));

    const t = d3.transition().duration(750);

    const link = group
      .append('g')
      .selectAll('line')
      .data(visibleLinks)
      .join(
        (enter) =>
          enter
            .append('line')
            .attr('stroke', '#4B5563')
            .attr('stroke-opacity', 0)
            .attr('stroke-width', 2)
            .call((enter) => enter.transition(t).attr('stroke-opacity', 0.3)),
        (update) => update,
        (exit) => exit.transition(t).attr('stroke-opacity', 0).remove()
      );

    const node = group
      .append('g')
      .selectAll('g')
      .data(visibleNodes, (d: any) => d.id)
      .join(
        (enter) => {
          const g = enter
            .append('g')
            .attr('cursor', 'pointer')
            .attr('opacity', 0)
            .on('click', (event, d: MathNode) => {
              if (d.level === 'N0') return;
              if (d.level === 'N1' || d.level === 'N2' || d.level === 'N3') {
                setCurrentLevel(d.level);
                setCurrentRoot(d.id);
              } else {
                navigate(`/domaine/${d.id}`);
              }
            })
            .on('mouseover', function (event, d) {
              d3.select(this)
                .select('image')
                .transition()
                .duration(300)
                .attr('width', (d.size ?? 150) * 1.2)
                .attr('height', (d.size ?? 150) * 1.2)
                .attr('x', -(d.size ?? 150) * 0.4)
                .attr('y', -(d.size ?? 150) * 0.4);
            })
            .on('mouseout', function (event, d) {
              d3.select(this)
                .select('image')
                .transition()
                .duration(300)
                .attr('width', d.size ?? 150)
                .attr('height', d.size ?? 150)
                .attr('x', -(d.size ?? 150) * 0.3)
                .attr('y', -(d.size ?? 150) * 0.3);
            })
            .call(
              d3
                .drag()
                .on('start', dragstarted)
                .on('drag', dragged)
                .on('end', dragended)
            );

          g.append('image')
            .attr('xlink:href', (d: MathNode) => getImageForNode(d))
            .attr('width', (d: MathNode) => d.size ?? 150)
            .attr('height', (d: MathNode) => d.size ?? 150)
            .attr('x', (d: MathNode) => -(d.size ?? 150) * 0.3)
            .attr('y', (d: MathNode) => -(d.size ?? 150) * 0.3)
            .attr('opacity', 0.95)
            .style('transition', 'all 0.3s ease');

          g.append('text')
            .attr('text-anchor', 'middle')
            .attr('dominant-baseline', 'middle')
            .attr('fill', '#fff')
            .attr('font-size', '14px')
            .text((d: MathNode) => d.name);

          return g.transition(t).attr('opacity', 1);
        },
        (update) => update,
        (exit) => exit.transition(t).attr('opacity', 0).remove()
      );

    simulation.on('tick', () => {
      link
        .attr('x1', (d: any) => (d.source as any).x)
        .attr('y1', (d: any) => (d.source as any).y)
        .attr('x2', (d: any) => (d.target as any).x)
        .attr('y2', (d: any) => (d.target as any).y);

      node.attr('transform', (d: any) => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event, d) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }

    function dragged(event, d) {
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragended(event, d) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }

    return () => simulation.stop();
  }, [navigate, currentLevel, currentRoot]);

  const handleBackNavigation = () => {
    const currentNode = nodes.find((n) => n.id === currentRoot);
    if (!currentNode || !currentNode.parentId) {
      // Si pas de parent, retourner au niveau N0
      setCurrentLevel('N0');
      setCurrentRoot('cartographie');
    } else {
      // Naviguer vers le parent
      const parentNode = nodes.find((n) => n.id === currentNode.parentId);
      if (parentNode) {
        if (parentNode.level === 'N0') {
          setCurrentLevel('N0');
          setCurrentRoot('cartographie');
        } else {
          setCurrentLevel(parentNode.level);
          setCurrentRoot(parentNode.id);
        }
      }
    }
  };

  const currentZoneName = (() => {
    const current = nodes.find((n) => n.id === currentRoot);
    if (!current) return '';
    if (current.level === 'N0') return "L'univers des mathématiques";
    if (current.level === 'N1') return `${current.name}`;
    return `${current.name}`;
  })();

  const currentZoneDescription = (() => {
    const current = nodes.find((n) => n.id === currentRoot);
    if (!current) return '';
    return `${current.description}`;
  })();

  const currentNode = nodes.find((n) => n.id === currentRoot);

  return (
    <div className="relative">
      {currentLevel !== 'N0' && (
        <button
          className="absolute top-4 right-4 z-10 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow"
          onClick={handleBackNavigation}
        >
          Remonter d'un niveau
        </button>
      )}

      <div className="absolute top-4 left-4 z-10 bg-black bg-opacity-50 text-white px-4 py-2 rounded shadow">
        {currentZoneName}
        <div className="text-sm text-gray-200 mt-1 italic">
          {currentZoneDescription}
        </div>
        {currentNode?.explorerLink && (
          <a
            href={currentNode.explorerLink}
            className="inline-block mt-2 text-blue-300 hover:text-blue-200 text-sm underline"
            onClick={(e) => {
              e.preventDefault();
              navigate(currentNode.explorerLink!);
            }}
          >
            Explorer
          </a>
        )}
      </div>

      <div className="relative w-full h-[600px] bg-black bg-[url('https://res.cloudinary.com/dgsvjcdfk/image/upload/v1753950614/Ciel_Noir_n2j0xs.jpg')] bg-cover">
        <svg
          ref={svgRef}
          className="w-full h-full transition-all duration-500"
        />
      </div>

      {tooltip.visible && (
        <div
          className="fixed bg-gray-800 text-white p-4 rounded-lg shadow-xl text-sm max-w-xs z-50 border border-gray-700"
          style={{
            left: tooltip.x + 10,
            top: tooltip.y + 10,
            transform: 'translateY(-50%)',
          }}
        >
          {tooltip.content}
        </div>
      )}
    </div>
  );
};

export default MathMap;
