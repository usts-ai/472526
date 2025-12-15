import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PoetryGeneratorProps {
  onPoemGenerated: (poem: any) => void;
}

const PoetryGenerator: React.FC<PoetryGeneratorProps> = ({ onPoemGenerated }) => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPoem, setGeneratedPoem] = useState<string | null>(null);

  const mockPoems = [
    `Dans l'ombre de la nuit étoilée,
Les mots dansent comme des lucioles,
Chaque vers est une mélodie,
Qui résonne dans l'âme tranquille.`,

    `L'aube se lève doucement,
Embrassant le monde de sa lumière,
Les rêves s'envolent vers l'horizon,
Portés par le vent de l'espoir.`,

    `Au creux de l'océan des sentiments,
Les émotions flottent comme des algues,
Chaque vague apporte un nouveau sens,
À cette poésie qui nous rassemble.`,
  ];

  const handleGenerate = () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setGeneratedPoem(null);

    setTimeout(() => {
      const randomPoem = mockPoems[Math.floor(Math.random() * mockPoems.length)];
      setGeneratedPoem(randomPoem);
      setIsGenerating(false);
      onPoemGenerated({
        id: Date.now(),
        title: prompt,
        content: randomPoem,
        date: new Date().toLocaleDateString('fr-FR'),
      });
    }, 2000);
  };

  return (
    <section id="generer" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Générateur de Poésie IA
            </span>
          </h2>
          <p className="text-gray-300 text-lg">
            Entrez un thème, un mot-clé ou une émotion, et laissez l'IA créer une poésie unique pour vous
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-2xl border border-purple-500/30"
        >
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Votre inspiration
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ex: amour, nature, voyage, mélancolie..."
                className="w-full h-32 bg-black/50 border border-purple-500/50 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              />
            </div>

            <motion.button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-purple-500/50 transition-all"
            >
              {isGenerating ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                  Génération en cours...
                </span>
              ) : (
                'Générer un poème'
              )}
            </motion.button>

            <AnimatePresence mode="wait">
              {generatedPoem && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="mt-8 p-6 bg-black/30 rounded-lg border border-pink-500/30"
                >
                  <h3 className="text-xl font-semibold mb-4 text-purple-300">Votre poème généré</h3>
                  <div className="text-gray-200 whitespace-pre-line text-lg leading-relaxed font-serif">
                    {generatedPoem}
                  </div>
                  <div className="mt-6 flex gap-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-purple-600/50 hover:bg-purple-600 rounded-lg transition-colors"
                    >
                      Partager
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-pink-600/50 hover:bg-pink-600 rounded-lg transition-colors"
                    >
                      Enregistrer
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PoetryGenerator;
