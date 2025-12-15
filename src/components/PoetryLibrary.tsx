import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Poem {
  id: number;
  title: string;
  content: string;
  date: string;
  author?: string;
}

interface PoetryLibraryProps {
  poems: Poem[];
}

const PoetryLibrary: React.FC<PoetryLibraryProps> = ({ poems }) => {
  const [selectedCategory, setSelectedCategory] = useState('tous');

  const mockPoems: Poem[] = [
    {
      id: 1,
      title: 'Lueurs du matin',
      content: `Dans l'ombre de la nuit étoilée,
Les mots dansent comme des lucioles,
Chaque vers est une mélodie,
Qui résonne dans l'âme tranquille.`,
      date: '15 mars 2024',
      author: 'IA Poète',
    },
    {
      id: 2,
      title: 'Horizon infini',
      content: `L'aube se lève doucement,
Embrassant le monde de sa lumière,
Les rêves s'envolent vers l'horizon,
Portés par le vent de l'espoir.`,
      date: '12 mars 2024',
      author: 'IA Poète',
    },
    {
      id: 3,
      title: 'Océan des sentiments',
      content: `Au creux de l'océan des sentiments,
Les émotions flottent comme des algues,
Chaque vague apporte un nouveau sens,
À cette poésie qui nous rassemble.`,
      date: '10 mars 2024',
      author: 'IA Poète',
    },
    {
      id: 4,
      title: 'Symphonie silencieuse',
      content: `Le silence chante sa propre chanson,
Dans les interstices entre les mots,
Où l'âme trouve sa résonance,
Et le cœur bat au rythme de l'éternité.`,
      date: '8 mars 2024',
      author: 'IA Poète',
    },
  ];

  const allPoems = [...mockPoems, ...poems];
  const categories = ['tous', 'amour', 'nature', 'mélancolie', 'espoir'];

  return (
    <section id="bibliotheque" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-black/50">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Bibliothèque de Poésie
            </span>
          </h2>
          <p className="text-gray-300 text-lg">
            Explorez une collection de poèmes générés par l'IA et partagés par la communauté
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </motion.button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allPoems.map((poem, index) => (
            <motion.div
              key={poem.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur-md rounded-xl p-6 border border-purple-500/30 hover:border-pink-500/50 transition-all cursor-pointer group"
            >
              <div className="mb-4">
                <h3 className="text-xl font-bold text-purple-300 mb-2 group-hover:text-pink-300 transition-colors">
                  {poem.title}
                </h3>
                <p className="text-sm text-gray-400">{poem.date}</p>
              </div>
              <div className="text-gray-200 whitespace-pre-line leading-relaxed font-serif mb-4 line-clamp-4">
                {poem.content}
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-purple-500/30">
                <span className="text-sm text-gray-400">{poem.author || 'Utilisateur'}</span>
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 hover:bg-purple-600/30 rounded-lg transition-colors"
                    aria-label="Partager"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 hover:bg-pink-600/30 rounded-lg transition-colors"
                    aria-label="Favoris"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PoetryLibrary;
