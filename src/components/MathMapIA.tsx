{
  /* Interactive Map */
}
<section className="py-20 px-4 sm:px-6 lg:px-8">
  <div className="max-w-7xl mx-auto">
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-slate-50 mb-4">
        Carte Interactive de l'Univers Mathématique
      </h2>
      <p className="text-slate-300 max-w-2xl mx-auto">
        Cliquez sur les éléments pour explorer. Chaque galaxie représente un
        domaine majeur, chaque système solaire un sous-domaine, et chaque
        planète un cours spécifique.
      </p>
    </div>

    {/* Map Container */}
    <div
      className="glass-card p-8 relative overflow-hidden"
      style={{ height: '600px' }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 800 600"
        className="absolute inset-0"
        style={{ transform: `scale(${zoomLevel})` }}
      >
        {/* Background stars */}
        {[...Array(50)].map((_, i) => (
          <circle
            key={i}
            cx={Math.random() * 800}
            cy={Math.random() * 600}
            r={Math.random() * 2}
            fill="rgba(255, 255, 255, 0.3)"
            className="floating-animation"
            style={{ animationDelay: `${Math.random() * 6}s` }}
          />
        ))}

        {/* Connections */}
        {mathsUniverse.galaxies.map((galaxy) => (
          <line
            key={`connection-${galaxy.id}`}
            x1={mathsUniverse.core.x}
            y1={mathsUniverse.core.y}
            x2={galaxy.x}
            y2={galaxy.y}
            stroke="rgba(34, 211, 238, 0.3)"
            strokeWidth="2"
            className="transition-all duration-300"
          />
        ))}

        {/* Core - Mathematics */}
        <g className="galaxy-node" onClick={() => setSelectedNode('maths')}>
          <circle
            cx={mathsUniverse.core.x}
            cy={mathsUniverse.core.y}
            r="30"
            fill="url(#coreGradient)"
            className="cursor-pointer"
          />
          <text
            x={mathsUniverse.core.x}
            y={mathsUniverse.core.y + 50}
            textAnchor="middle"
            className="fill-slate-50 text-sm font-semibold"
          >
            Mathématiques
          </text>
        </g>

        {/* Galaxies */}
        {mathsUniverse.galaxies.map((galaxy) => (
          <g
            key={galaxy.id}
            className="galaxy-node"
            onClick={() => setSelectedNode(galaxy.id)}
          >
            <circle
              cx={galaxy.x}
              cy={galaxy.y}
              r="20"
              fill={`url(#${galaxy.id}Gradient)`}
              className="cursor-pointer"
            />
            <text
              x={galaxy.x}
              y={galaxy.y + 35}
              textAnchor="middle"
              className="fill-slate-50 text-xs font-medium"
            >
              {galaxy.label}
            </text>
          </g>
        ))}

        {/* Systems */}
        {mathsUniverse.systems.map((system) => (
          <g
            key={system.id}
            className="planet-node"
            onClick={() => setSelectedNode(system.id)}
          >
            <circle
              cx={system.x}
              cy={system.y}
              r="8"
              fill="#facc15"
              className="cursor-pointer"
            />
            <text
              x={system.x}
              y={system.y + 20}
              textAnchor="middle"
              className="fill-slate-300 text-xs"
            >
              {system.label}
            </text>
          </g>
        ))}

        {/* Gradients */}
        <defs>
          <radialGradient id="coreGradient">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#0891b2" />
          </radialGradient>
          {mathsUniverse.galaxies.map((galaxy) => (
            <radialGradient
              key={`${galaxy.id}Gradient`}
              id={`${galaxy.id}Gradient`}
            >
              <stop offset="0%" stopColor={galaxy.color.split(' ')[1]} />
              <stop offset="100%" stopColor={galaxy.color.split(' ')[3]} />
            </radialGradient>
          ))}
        </defs>
      </svg>

      {/* Controls */}
      <div className="absolute top-4 right-4 flex flex-col space-y-2">
        <button
          onClick={() => setZoomLevel(Math.min(zoomLevel + 0.2, 2))}
          className="bg-slate-700/50 text-slate-200 p-2 rounded-lg hover:bg-slate-600/50 transition-colors"
        >
          <Zap size={16} />
        </button>
        <button
          onClick={() => setZoomLevel(Math.max(zoomLevel - 0.2, 0.5))}
          className="bg-slate-700/50 text-slate-200 p-2 rounded-lg hover:bg-slate-600/50 transition-colors"
        >
          <Eye size={16} />
        </button>
        <button
          onClick={() => setZoomLevel(1)}
          className="bg-slate-700/50 text-slate-200 p-2 rounded-lg hover:bg-slate-600/50 transition-colors"
        >
          <Search size={16} />
        </button>
      </div>
    </div>

    {/* Selected Node Info */}
    {selectedNode && (
      <div className="mt-8 glass-card p-6">
        <h3 className="text-xl font-bold text-slate-50 mb-2">
          {selectedNode === 'maths'
            ? "Mathématiques - Le Cœur de l'Univers"
            : mathsUniverse.galaxies.find((g) => g.id === selectedNode)
                ?.label ||
              mathsUniverse.systems.find((s) => s.id === selectedNode)?.label}
        </h3>
        <p className="text-slate-300">
          {selectedNode === 'maths'
            ? 'Le centre de notre univers mathématique. Toutes les branches des mathématiques rayonnent à partir de ce point central.'
            : 'Cliquez pour explorer ce domaine en détail et découvrir les cours, exercices et outils disponibles.'}
        </p>
        <button className="mt-4 btn-primary">Explorer ce domaine</button>
      </div>
    )}
  </div>
  //
</section>;
