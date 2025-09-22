import React from 'react';

interface ResultPanelProps {
  children: React.ReactNode;
}

const ResultPanel: React.FC<ResultPanelProps> = ({ children }) => {
  return (
    <div 
      className="bg-gray-50 p-4 rounded-lg space-y-4 animate-fade-in-up"
      role="status"
      aria-live="polite"
    >
      {children}
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default ResultPanel;
