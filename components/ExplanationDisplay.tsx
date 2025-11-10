
import React from 'react';

interface ExplanationDisplayProps {
  explanation: string;
  isLoading: boolean;
}

const LoadingSkeleton: React.FC = () => (
  <div className="space-y-6 animate-pulse">
    <div className="h-4 bg-slate-700 rounded w-1/4"></div>
    <div className="space-y-3">
      <div className="h-3 bg-slate-700 rounded"></div>
      <div className="h-3 bg-slate-700 rounded w-5/6"></div>
      <div className="h-3 bg-slate-700 rounded w-4/6"></div>
    </div>
    <div className="h-4 bg-slate-700 rounded w-1/3"></div>
     <div className="space-y-3">
      <div className="h-3 bg-slate-700 rounded"></div>
      <div className="h-3 bg-slate-700 rounded w-5/6"></div>
    </div>
  </div>
);

export const ExplanationDisplay: React.FC<ExplanationDisplayProps> = ({ explanation, isLoading }) => {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-md p-6 h-full min-h-[300px] lg:min-h-[612px] overflow-y-auto">
      <h2 className="text-lg font-semibold text-white mb-4">Explanation</h2>
      {isLoading ? (
        <LoadingSkeleton />
      ) : explanation ? (
        <div className="prose prose-invert prose-sm max-w-none prose-p:text-slate-300 prose-headings:text-slate-100 prose-strong:text-slate-100 prose-code:text-indigo-300 prose-code:before:content-none prose-code:after:content-none prose-pre:bg-slate-900/70">
          <div dangerouslySetInnerHTML={{ __html: explanation.replace(/\n/g, '<br />') }} />
        </div>
      ) : (
        <div className="flex items-center justify-center h-full">
          <p className="text-slate-500">
            The explanation for your code will appear here.
          </p>
        </div>
      )}
    </div>
  );
};
