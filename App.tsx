
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { CodeInput } from './components/CodeInput';
import { LanguageSelector } from './components/LanguageSelector';
import { ExplanationDisplay } from './components/ExplanationDisplay';
import { SparklesIcon } from './components/icons/SparklesIcon';
import { explainCode } from './services/geminiService';
import { LANGUAGES } from './constants';

const App: React.FC = () => {
  const [code, setCode] = useState<string>('');
  const [language, setLanguage] = useState<string>(LANGUAGES[0].value);
  const [explanation, setExplanation] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleExplainCode = useCallback(async () => {
    if (!code.trim()) {
      setError('Please enter some code to explain.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setExplanation('');

    try {
      const result = await explainCode(code, language);
      setExplanation(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [code, language]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-8">
          {/* Input Section */}
          <div className="flex flex-col space-y-6">
            <LanguageSelector
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            />
            <CodeInput
              value={code}
              onChange={(e) => setCode(e.target.value)}
              language={language}
            />
            <button
              onClick={handleExplainCode}
              disabled={isLoading}
              className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-3 text-base font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Explaining...
                </>
              ) : (
                <>
                  <SparklesIcon className="mr-2 h-5 w-5" />
                  Explain Code
                </>
              )}
            </button>
            {error && <p className="text-red-400 text-center">{error}</p>}
          </div>

          {/* Output Section */}
          <div className="mt-8 lg:mt-0">
            <ExplanationDisplay explanation={explanation} isLoading={isLoading} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
