
import React from 'react';
import { BrainCircuitIcon } from './icons/BrainCircuitIcon';

export const Header: React.FC = () => {
  return (
    <header className="border-b border-slate-700/50 bg-slate-900/75 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-5">
        <div className="flex items-center space-x-3">
          <BrainCircuitIcon className="h-10 w-10 text-indigo-400"/>
          <div>
            <h1 className="text-2xl font-bold text-white">AI Code Explainer</h1>
            <p className="text-sm text-slate-400">
              Get instant, AI-powered explanations for your code snippets.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};
