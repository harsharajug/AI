
import React from 'react';

interface CodeInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  language: string;
}

export const CodeInput: React.FC<CodeInputProps> = ({ value, onChange, language }) => {
  return (
    <div className="relative w-full h-full min-h-[300px] lg:min-h-[500px]">
      <textarea
        value={value}
        onChange={onChange}
        placeholder={`Paste your ${language} code here...`}
        className="w-full h-full p-4 bg-slate-800 border border-slate-700 rounded-md text-slate-200 font-mono text-sm resize-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200"
        spellCheck="false"
      />
    </div>
  );
};
