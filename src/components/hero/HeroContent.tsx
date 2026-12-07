
import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguageStore } from '@/services/articleService';

const categoryChips = [
  { es: 'Arte', en: 'Art', slug: 'arte' },
  { es: 'Música', en: 'Music', slug: 'musica' },
  { es: 'Naturaleza', en: 'Nature', slug: 'naturaleza' },
  { es: 'Vida Sustentable', en: 'Sustainable Living', slug: 'vida-sustentable' },
  { es: 'Diseño', en: 'Design', slug: 'diseno' },
  { es: 'Viajes', en: 'Travel', slug: 'viajes' },
  { es: 'IA e Innovación', en: 'AI & Innovation', slug: 'ia' },
];

const HeroContent: React.FC = () => {
  const { language } = useLanguageStore();
  const isEn = language === 'en';

  return (
    <div className="max-w-4xl mx-auto text-center text-white px-4">

      {/* Overline chip */}
      <div
        className="inline-flex items-center gap-2 border border-white/25 bg-black/35 backdrop-blur-md rounded-full px-5 py-2 mb-7"
        style={{ animation: 'fadeInUp 0.7s ease-out 0ms both' }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-monarca-amber" />
        <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/90">
          {isEn
            ? 'A KUPURI Media Publication · Barrio Santa María, CDMX'
            : 'Una Publicación de KUPURI Media · Barrio Santa María, CDMX'}
        </span>
      </div>

      {/* Main headline */}
      <h1
        className="font-display font-bold leading-[1.02] tracking-tight mb-5"
        style={{
          fontSize: 'clamp(2.8rem, 7.6vw, 6.4rem)',
          textShadow: '0 4px 36px rgba(0,0,0,0.55)',
          animation: 'fadeInUp 0.8s ease-out 120ms both',
        }}
      >
        {isEn ? 'Positive stories from' : 'Historias positivas de'}
        <span className="block" style={{ color: '#F5B041' }}>
          {isEn ? 'Mexico for the world.' : 'México para el mundo.'}
        </span>
      </h1>

      {/* Subtitle */}
      <p
        className="text-base md:text-xl font-light leading-relaxed text-white/90 max-w-2xl mx-auto mb-10"
        style={{ textShadow: '0 2px 16px rgba(0,0,0,0.5)', animation: 'fadeInUp 0.8s ease-out 240ms both' }}
      >
        {isEn
          ? 'Art, music, nature, design, travel, and innovation through a human, sustainable, and profoundly Mexican lens.'
          : 'Arte, música, naturaleza, diseño, viajes e innovación desde una mirada humana, sustentable y profundamente mexicana.'}
      </p>

      {/* CTA buttons */}
      <div
        className="flex flex-col sm:flex-row justify-center gap-4"
        style={{ animation: 'fadeInUp 0.8s ease-out 320ms both' }}
      >
        <a
          href="#articles"
          className="inline-flex min-h-[52px] items-center justify-center px-9 py-3.5 rounded-full font-semibold text-base text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg"
          style={{ backgroundColor: '#D35400' }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#E67E22')}
          onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#D35400')}
        >
          {isEn ? 'Read stories' : 'Leer historias'}
        </a>
        <Link
          to="/primera-edicion"
          className="inline-flex min-h-[52px] items-center justify-center px-9 py-3.5 rounded-full font-medium text-base text-white bg-black/35 border border-white/45 backdrop-blur-md hover:bg-white/15 hover:border-white/75 transition-all duration-200"
        >
          {isEn ? 'Explore print edition' : 'Explorar edición impresa'}
        </Link>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default HeroContent;
