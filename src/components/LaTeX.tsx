import React from 'react';
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';

interface LaTeXProps {
  children: string;
  block?: boolean;
}

const LaTeX: React.FC<LaTeXProps> = ({ children, block = false }) => {
  try {
    return block ? (
      <BlockMath math={children} />
    ) : (
      <InlineMath math={children} />
    );
  } catch (error) {
    return (
      <span className="text-red-400 bg-red-500/10 px-2 py-1 rounded text-sm">
        Erreur LaTeX: {children}
      </span>
    );
  }
};

export default LaTeX;