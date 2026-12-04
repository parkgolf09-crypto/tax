import React from 'react';
import { BlurFade } from './magicui/blur-fade';

interface ResultPanelProps {
  children: React.ReactNode;
}

const ResultPanel: React.FC<ResultPanelProps> = ({ children }) => {
  return (
    <BlurFade
      className="bg-gray-50 p-5 rounded-2xl space-y-4 border border-gray-100"
      delay={0.05}
      duration={0.45}
      offset={10}
    >
      <div role="status" aria-live="polite">
        {children}
      </div>
    </BlurFade>
  );
};

export default ResultPanel;
