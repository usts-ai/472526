import React, { useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import PoetryGenerator from '../components/PoetryGenerator';
import PoetryLibrary from '../components/PoetryLibrary';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  const [generatedPoems, setGeneratedPoems] = useState<any[]>([]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900 to-black text-white overflow-x-hidden">
      <Header />
      <Hero />
      <PoetryGenerator onPoemGenerated={(poem) => setGeneratedPoems([poem, ...generatedPoems])} />
      <PoetryLibrary poems={generatedPoems} />
      <Footer />
    </div>
  );
};

export default HomePage;
