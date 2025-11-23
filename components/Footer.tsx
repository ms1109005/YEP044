
import React from 'react';
import { Instagram, Facebook, Linkedin } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
               <div className="bg-white rounded-lg px-3 py-1 inline-block">
                  <img 
                    src="images/logo-removebg-preview.png" 
                    alt="SUNBAG" 
                    className="h-10 w-auto object-contain" 
                  />
               </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              La boutique officielle pour vos kits solaires prêts à expédier. Autonomie et liberté pour toutes vos aventures.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-dark transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white">Navigation</h4>
            <div className="flex flex-col gap-3">
              <button onClick={() => onNavigate('home')} className="text-left text-gray-400 hover:text-accent transition-colors">Accueil</button>
              <button onClick={() => onNavigate('story')} className="text-left text-gray-400 hover:text-accent transition-colors">À propos</button>
              <button onClick={() => onNavigate('shop')} className="text-left text-gray-400 hover:text-accent transition-colors">Boutique</button>
              <button onClick={() => onNavigate('contact')} className="text-left text-gray-400 hover:text-accent transition-colors">Contact</button>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white">Support</h4>
            <div className="space-y-3 text-gray-400">
              <p className="hover:text-white cursor-pointer">hello@sunbag.fr</p>
              <p>+32 4 123 45 67</p>
              <p>Chat 7j/7</p>
            </div>
          </div>

          {/* Logistic */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white">Logistique</h4>
            <div className="space-y-3 text-gray-400">
              <p>Liège, Belgique</p>
              <p className="text-accent">Livraison express 24h</p>
              <button onClick={() => onNavigate('contact')} className="hover:text-white underline decoration-gray-600 underline-offset-4">FAQ & retours</button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
          © 2025 SUNBAG · Tous droits réservés.
        </div>
      </div>
    </footer>
  );
};
