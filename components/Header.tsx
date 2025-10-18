
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center my-8 md:my-12">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
        Enhance your AI Prompts in Seconds ⚡
      </h1>
      <p className="mt-4 text-lg sm:text-xl text-indigo-200 max-w-2xl mx-auto">
        Boost your ideas with smart rewriting powered by AI.
      </p>
    </header>
  );
};

export default Header;
