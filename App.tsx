
import React from 'react';
import Header from './components/Header';
import PromptEditor from './components/PromptEditor';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 text-white font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main>
          <PromptEditor />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
