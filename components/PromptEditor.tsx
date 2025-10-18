
import React, { useState, useCallback } from 'react';
import { TONES, STYLES, PLATFORMS } from '../constants';
import { enhancePrompt } from '../services/geminiService';
import useLocalStorage from '../hooks/useLocalStorage';
import type { EnhancedPrompt } from '../types';
import History from './History';
import { CopyIcon, RegenerateIcon, DownloadIcon, CheckIcon } from './icons';

const PromptEditor: React.FC = () => {
  const [originalPrompt, setOriginalPrompt] = useState('');
  const [enhancedPrompt, setEnhancedPrompt] = useState('');
  const [tone, setTone] = useState(TONES[0]);
  const [style, setStyle] = useState(STYLES[0]);
  const [platform, setPlatform] = useState(PLATFORMS[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showComparison, setShowComparison] = useState(false);
  const [history, setHistory] = useLocalStorage<EnhancedPrompt[]>('promptHistory', []);
  const [copied, setCopied] = useState(false);

  const handleEnhanceClick = useCallback(async () => {
    if (!originalPrompt.trim()) {
      setError('Please enter a prompt to enhance.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setEnhancedPrompt('');

    try {
      const result = await enhancePrompt({ prompt: originalPrompt, tone, style, platform });
      setEnhancedPrompt(result);
      
      const newHistoryItem: EnhancedPrompt = {
        id: new Date().toISOString(),
        original: originalPrompt,
        enhanced: result,
        tone,
        style,
        platform,
        timestamp: Date.now()
      };
      setHistory(prev => [newHistoryItem, ...prev].slice(0, 3));

    } catch (e: any) {
      setError(e.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [originalPrompt, tone, style, platform, setHistory]);

  const handleRegenerateClick = () => {
    handleEnhanceClick();
  };

  const handleCopyClick = () => {
    navigator.clipboard.writeText(enhancedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadClick = () => {
    const blob = new Blob([enhancedPrompt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'enhanced-prompt.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  
  const handleSelectHistory = (item: EnhancedPrompt) => {
    setOriginalPrompt(item.original);
    setEnhancedPrompt(item.enhanced);
    setTone(item.tone);
    setStyle(item.style);
    setPlatform(item.platform);
  }
  
  const handleClearHistory = () => {
    setHistory([]);
  }

  const renderPromptArea = (title: string, content: string, placeholder: string) => (
    <div className="flex-1 flex flex-col">
      <label className="text-sm font-medium text-indigo-300 mb-2">{title}</label>
      <textarea
        value={content}
        onChange={title === 'Your Prompt' ? (e) => setOriginalPrompt(e.target.value) : undefined}
        readOnly={title !== 'Your Prompt'}
        placeholder={placeholder}
        className="w-full h-48 bg-gray-900/70 text-gray-200 rounded-lg p-4 border border-white/20 focus:ring-2 focus:ring-purple-400 focus:outline-none resize-none transition-all duration-300"
      />
    </div>
  );

  return (
    <div className="w-full bg-white/5 backdrop-blur-lg rounded-xl shadow-2xl p-6 md:p-8 transition-all duration-500 ease-in-out">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <SelectControl label="Tone" value={tone} onChange={setTone} options={TONES} />
        <SelectControl label="Style" value={style} onChange={setStyle} options={STYLES} />
        <SelectControl label="Platform" value={platform} onChange={setPlatform} options={PLATFORMS} />
      </div>

      <div className={`flex flex-col md:flex-row gap-6 ${enhancedPrompt && 'mb-6'}`}>
        {showComparison && enhancedPrompt ? (
          <>
            {renderPromptArea('Your Prompt', originalPrompt, 'e.g., a photo of a cat programming')}
            {renderPromptArea('Enhanced Prompt', enhancedPrompt, 'Generating...')}
          </>
        ) : (
          renderPromptArea('Your Prompt', originalPrompt, 'e.g., a photo of a cat programming')
        )}
      </div>

      {!showComparison && enhancedPrompt && (
        <div className="mb-6">
          {renderPromptArea('Enhanced Prompt', enhancedPrompt, 'Generating...')}
        </div>
      )}
      
      {error && <p className="text-red-400 text-sm my-4">{error}</p>}
      
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          onClick={handleEnhanceClick}
          disabled={isLoading}
          className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Enhancing...
            </>
          ) : (
            'Enhance Prompt'
          )}
        </button>

        {enhancedPrompt && !isLoading && (
          <div className="flex items-center gap-2">
            <ActionButton onClick={handleCopyClick} label="Copy">
              {copied ? <CheckIcon className="w-5 h-5" /> : <CopyIcon className="w-5 h-5" />}
            </ActionButton>
            <ActionButton onClick={handleRegenerateClick} label="Regenerate">
              <RegenerateIcon className="w-5 h-5" />
            </ActionButton>
            <ActionButton onClick={handleDownloadClick} label="Download">
              <DownloadIcon className="w-5 h-5" />
            </ActionButton>
          </div>
        )}
      </div>
      
      {enhancedPrompt && (
         <div className="flex items-center justify-center mt-6">
           <label htmlFor="compare-toggle" className="flex items-center cursor-pointer">
             <span className="mr-3 text-sm font-medium text-gray-300">Compare</span>
             <div className="relative">
               <input type="checkbox" id="compare-toggle" className="sr-only" checked={showComparison} onChange={() => setShowComparison(!showComparison)} />
               <div className="block bg-gray-600 w-14 h-8 rounded-full"></div>
               <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${showComparison ? 'transform translate-x-6 bg-purple-400' : ''}`}></div>
             </div>
           </label>
         </div>
       )}

       <History history={history} onSelect={handleSelectHistory} onClear={handleClearHistory} />
    </div>
  );
};


interface SelectControlProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}
const SelectControl: React.FC<SelectControlProps> = ({ label, value, onChange, options }) => (
  <div>
    <label className="block text-sm font-medium text-indigo-300 mb-2">{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-gray-900/70 border border-white/20 text-white rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-400 focus:outline-none"
    >
      {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  </div>
);

interface ActionButtonProps {
    onClick: () => void;
    label: string;
    children: React.ReactNode;
}
const ActionButton: React.FC<ActionButtonProps> = ({ onClick, label, children }) => (
    <button
        onClick={onClick}
        aria-label={label}
        className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
    >
        {children}
    </button>
);


export default PromptEditor;
