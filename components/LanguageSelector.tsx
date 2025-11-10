
import React from 'react';
import { LANGUAGES } from '../constants';

interface LanguageSelectorProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ value, onChange }) => {
  return (
    <div>
      <label htmlFor="language" className="block text-sm font-medium leading-6 text-slate-300">
        Programming Language
      </label>
      <select
        id="language"
        name="language"
        value={value}
        onChange={onChange}
        className="mt-2 block w-full rounded-md border-0 bg-white/5 py-2 pl-3 pr-10 text-slate-200 ring-1 ring-inset ring-slate-700 focus:ring-2 focus:ring-indigo-500 sm:text-sm sm:leading-6"
      >
        {LANGUAGES.map((lang) => (
          <option key={lang.value} value={lang.value} className="bg-slate-800">
            {lang.label}
          </option>
        ))}
      </select>
    </div>
  );
};
