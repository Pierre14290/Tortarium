import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  AlertCircle,
  Lightbulb,
  BookOpen,
  CheckCircle,
  HelpCircle,
  ListTree,
} from 'lucide-react';
import LaTeX from './LaTeX';
import { Info } from 'lucide-react';

interface DemonstrationProps {
  title: string;
  children: React.ReactNode;
}

export const Demonstration: React.FC<DemonstrationProps> = ({
  title,
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="my-6 border border-blue-500/30 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 bg-blue-500/10 hover:bg-blue-500/20 transition-colors flex items-center justify-between text-left"
      >
        <div className="flex items-center space-x-2">
          <BookOpen size={18} className="text-blue-400" />
          <span className="font-medium text-blue-300">
            Démonstration : {title}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          {isOpen ? <EyeOff size={16} /> : <Eye size={16} />}
          {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </div>
      </button>
      {isOpen && (
        <div className="px-4 py-4 bg-slate-800/30 border-t border-blue-500/20">
          {children}
        </div>
      )}
    </div>
  );
};

interface RemarkProps {
  children: React.ReactNode;
  type?: 'info' | 'warning' | 'tip';
}

export const Remark: React.FC<RemarkProps> = ({ children, type = 'info' }) => {
  const styles = {
    info: {
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/30',
      icon: <AlertCircle size={18} className="text-cyan-400" />,
      title: 'Remarque',
    },
    warning: {
      bg: 'bg-yellow-500/10',
      border: 'border-yellow-500/30',
      icon: <AlertCircle size={18} className="text-yellow-400" />,
      title: 'Attention',
    },
    tip: {
      bg: 'bg-green-500/10',
      border: 'border-green-500/30',
      icon: <Lightbulb size={18} className="text-green-400" />,
      title: 'Astuce',
    },
  };

  const style = styles[type];

  return (
    <div className={`my-4 p-4 rounded-lg border ${style.bg} ${style.border}`}>
      <div className="flex items-start space-x-3">
        {style.icon}
        <div className="flex-1">
          <div className="font-medium text-slate-200 mb-1">{style.title}</div>
          <div className="text-slate-300 text-sm">{children}</div>
        </div>
      </div>
    </div>
  );
};

interface ExampleProps {
  title: string;
  children: React.ReactNode;
}

export const Example: React.FC<ExampleProps> = ({ title, children }) => {
  return (
    <div className="my-6 p-4 bg-purple-500/10 border border-purple-500/30 rounded-lg">
      <div className="flex items-center space-x-2 mb-3">
        <Lightbulb size={18} className="text-purple-400" />
        <span className="font-medium text-purple-300">Exemple : {title}</span>
      </div>
      <div className="text-slate-300">{children}</div>
    </div>
  );
};

interface FormulaBoxProps {
  title?: string;
  children: React.ReactNode;
  important?: boolean;
}

export const FormulaBox: React.FC<FormulaBoxProps> = ({
  title,
  children,
  important = false,
}) => {
  return (
    <div
      className={`my-6 p-4 rounded-lg border ${
        important
          ? 'bg-orange-500/10 border-orange-500/30'
          : 'bg-slate-700/30 border-slate-600/50'
      }`}
    >
      {title && (
        <div
          className={`font-medium mb-3 ${
            important ? 'text-orange-300' : 'text-slate-200'
          }`}
        >
          {title}
        </div>
      )}
      <div className="text-center">{children}</div>
    </div>
  );
};

export const Details: React.FC<{
  title: string;
  children: React.ReactNode;
}> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="my-6 border border-indigo-500/30 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 bg-indigo-500/10 hover:bg-indigo-500/20 transition-colors flex items-center justify-between text-left"
      >
        <div className="flex items-center space-x-2">
          <Info size={18} className="text-indigo-400" />
          <span className="font-medium text-indigo-300">{title}</span>
        </div>
        <div className="flex items-center space-x-2">
          {isOpen ? <EyeOff size={16} /> : <Eye size={16} />}
          {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </div>
      </button>
      {isOpen && (
        <div className="px-4 py-4 bg-slate-800/30 border-t border-indigo-500/20">
          {children}
        </div>
      )}
    </div>
  );
};

// PREREQUIS
import { ArrowUpRight } from 'lucide-react';

export const Prerequisites: React.FC<{
  items: { title: string; href: string }[];
}> = ({ items }) => {
  return (
    <div className="my-6 p-4 border border-amber-500/30 bg-amber-500/10 rounded-lg">
      <div className="flex items-center space-x-2 mb-2">
        <AlertCircle size={18} className="text-amber-400" />
        <span className="text-amber-300 font-medium">
          Prérequis recommandés
        </span>
      </div>
      <ul className="list-inside text-slate-300 pl-2">
        {items.map((item, index) => (
          <li key={index}>
            <a
              href={item.href}
              className="text-amber-300 hover:underline flex items-center space-x-1"
            >
              <span>{item.title}</span>
              <ArrowUpRight size={14} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

// POUR ALLER PLUS LOIN
export const NextSteps: React.FC<{
  items: { title: string; href: string }[];
}> = ({ items }) => {
  return (
    <div className="my-6 p-4 border border-cyan-500/30 bg-cyan-500/10 rounded-lg">
      <div className="flex items-center space-x-2 mb-2">
        <Lightbulb size={18} className="text-cyan-400" />
        <span className="text-cyan-300 font-medium">Pour aller plus loin</span>
      </div>
      <ul className="list-disc list-inside text-slate-300 pl-2">
        {items.map((item, index) => (
          <li key={index}>
            <a
              href={item.href}
              className="text-cyan-300 hover:underline flex items-center space-x-1"
            >
              <span>{item.title}</span>
              <ArrowUpRight size={14} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

interface ExerciseHelperProps {
  title: string;
  hint?: React.ReactNode;
  steps?: React.ReactNode;
  solution?: React.ReactNode;
}

export const ExerciseHelper: React.FC<ExerciseHelperProps> = ({
  title,
  hint,
  steps,
  solution,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  return (
    <div className="my-6 border border-emerald-500/30 rounded-lg overflow-hidden">
      {/* BLOC GLOBAL */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 bg-emerald-500/10 hover:bg-emerald-500/20 transition-colors flex items-center justify-between text-left"
      >
        <div className="flex items-center space-x-2">
          <CheckCircle size={18} className="text-emerald-400" />
          <span className="font-medium text-emerald-300">{title}</span>
        </div>
        <div className="flex items-center space-x-2">
          {isOpen ? <EyeOff size={16} /> : <Eye size={16} />}
          {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </div>
      </button>

      {/* CONTENU INTERNE */}
      {isOpen && (
        <div className="px-4 py-4 bg-slate-800/30 border-t border-emerald-500/20 space-y-3">
          {/* Indice */}
          {hint && (
            <div className="border border-cyan-500/30 rounded-md">
              <button
                onClick={() => setShowHint(!showHint)}
                className="w-full px-3 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 flex items-center justify-between"
              >
                <div className="flex items-center space-x-2">
                  <HelpCircle size={16} className="text-cyan-400" />
                  <span className="text-cyan-300 font-medium">Indice</span>
                </div>
                {showHint ? (
                  <ChevronDown size={14} />
                ) : (
                  <ChevronRight size={14} />
                )}
              </button>
              {showHint && (
                <div className="px-3 py-2 text-slate-300 text-sm">{hint}</div>
              )}
            </div>
          )}

          {/* Démarche */}
          {steps && (
            <div className="border border-blue-500/30 rounded-md">
              <button
                onClick={() => setShowSteps(!showSteps)}
                className="w-full px-3 py-2 bg-blue-500/10 hover:bg-blue-500/20 flex items-center justify-between"
              >
                <div className="flex items-center space-x-2">
                  <ListTree size={16} className="text-blue-400" />
                  <span className="text-blue-300 font-medium">Démarche</span>
                </div>
                {showSteps ? (
                  <ChevronDown size={14} />
                ) : (
                  <ChevronRight size={14} />
                )}
              </button>
              {showSteps && (
                <div className="px-3 py-2 text-slate-300 text-sm">{steps}</div>
              )}
            </div>
          )}

          {/* Solution */}
          {solution && (
            <div className="border border-green-500/30 rounded-md">
              <button
                onClick={() => setShowSolution(!showSolution)}
                className="w-full px-3 py-2 bg-green-500/10 hover:bg-green-500/20 flex items-center justify-between"
              >
                <div className="flex items-center space-x-2">
                  <CheckCircle size={16} className="text-green-400" />
                  <span className="text-green-300 font-medium">Solution</span>
                </div>
                {showSolution ? (
                  <ChevronDown size={14} />
                ) : (
                  <ChevronRight size={14} />
                )}
              </button>
              {showSolution && (
                <div className="px-3 py-2 text-slate-300 text-sm">
                  {solution}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// === PDF VIEWER ===
import { useRef, useEffect } from 'react';
import { Download } from 'lucide-react';

interface PdfViewerProps {
  url: string;
  title?: string;
  downloadUrl?: string;
  orientation?: 'portrait' | 'landscape'; // A4 par défaut portrait
}

export const PdfViewer: React.FC<PdfViewerProps> = ({
  url,
  title,
  downloadUrl,
  orientation = 'portrait',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 1131 });

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        const ratio = orientation === 'portrait' ? Math.SQRT2 : 1 / Math.SQRT2;
        const height = width * ratio;
        setDimensions({ width, height });
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [orientation]);

  const handleOpenInNewTab = () => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleDownload = () => {
    if (downloadUrl) {
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = title || 'document.pdf';
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div
      ref={containerRef}
      className="my-6 border border-slate-600/50 rounded-lg overflow-hidden"
    >
      {/* Barre d’outils */}
      <div className="flex items-center justify-between bg-slate-800/70 px-4 py-2 border-b border-slate-600">
        <span className="text-slate-200 font-medium text-sm">
          {title || 'Document PDF'}
        </span>
        <div className="flex space-x-3">
          <button
            onClick={handleOpenInNewTab}
            className="text-slate-300 hover:text-cyan-400 transition-colors"
            title="Ouvrir dans un nouvel onglet"
          >
            <ArrowUpRight size={18} />
          </button>
          {downloadUrl && (
            <button
              onClick={handleDownload}
              className="text-slate-300 hover:text-green-400 transition-colors"
              title="Télécharger"
            >
              <Download size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Affichage PDF */}
      <iframe
        src={url}
        title={title || 'PDF Document'}
        width={dimensions.width}
        height={dimensions.height}
        style={{ border: '0' }}
      />
    </div>
  );
};
