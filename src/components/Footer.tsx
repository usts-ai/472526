import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Twitter', icon: '𝕏', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
    { name: 'Facebook', icon: '👥', href: '#' },
    { name: 'LinkedIn', icon: '💼', href: '#' },
  ];

  const footerLinks = {
    Produit: ['Fonctionnalités', 'Tarifs', 'API', 'Documentation'],
    Ressources: ['Blog', 'Tutoriels', 'Communauté', 'Support'],
    Entreprise: ['À propos', 'Carrières', 'Contact', 'Presse'],
    Légal: ['Confidentialité', 'Conditions', 'Cookies', 'Mentions légales'],
  };

  return (
    <footer id="apropos" className="bg-black/80 backdrop-blur-md border-t border-purple-500/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">✍</span>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  PoésieIA
                </span>
              </div>
              <p className="text-gray-400 mb-4">
                Créez de la poésie unique alimentée par l'intelligence artificielle. 
                Découvrez une nouvelle façon d'exprimer vos émotions à travers les mots.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-gradient-to-br from-purple-600/50 to-pink-600/50 rounded-lg flex items-center justify-center text-xl hover:from-purple-600 hover:to-pink-600 transition-all cursor-pointer"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link, linkIndex) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: (categoryIndex * 0.1) + (linkIndex * 0.05), duration: 0.3 }}
                      whileHover={{ x: 5, color: '#a855f7' }}
                      className="text-gray-400 hover:text-purple-400 transition-colors cursor-pointer block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-t border-purple-500/30 pt-8 flex flex-col sm:flex-row justify-between items-center"
        >
          <p className="text-gray-400 text-sm mb-4 sm:mb-0">
            © 2024 PoésieIA. Tous droits réservés.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <motion.a
              href="#"
              whileHover={{ color: '#a855f7' }}
              className="hover:text-purple-400 transition-colors cursor-pointer"
            >
              Confidentialité
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ color: '#a855f7' }}
              className="hover:text-purple-400 transition-colors cursor-pointer"
            >
              Conditions
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ color: '#a855f7' }}
              className="hover:text-purple-400 transition-colors cursor-pointer"
            >
              Cookies
            </motion.a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
