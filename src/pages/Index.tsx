
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import ArticleSection from '@/components/ArticleSection';
import NewsletterSubscription from '@/components/NewsletterSubscription';
import ResponsiveSearchBar from '@/components/ResponsiveSearchBar';
import { fetchArticles, useLanguageStore } from '@/services/articleService';
import { getMockArticles } from '@/utils/mockArticles';
import {
  ArrowRight, Star, Users, Heart, Lock, Leaf, Palette, Music, Globe, Cpu
} from 'lucide-react';
import PuertoVallartaDirectorySection from '@/components/PuertoVallartaDirectorySection';

const CATEGORIES = [
  { es: 'Todo', en: 'All', path: '/', icon: null },
  { es: 'Arte', en: 'Art', path: '/categoria/arte', icon: Palette },
  { es: 'Música', en: 'Music', path: '/categoria/musica', icon: Music },
  { es: 'Naturaleza', en: 'Nature', path: '/categoria/naturaleza', icon: Leaf },
  { es: 'Vida Sustentable', en: 'Sustainable Living', path: '/categoria/vida-sustentable', icon: Leaf },
  { es: 'Diseño', en: 'Design', path: '/categoria/diseno', icon: Palette },
  { es: 'Viajes', en: 'Travel', path: '/categoria/viajes', icon: Globe },
  { es: 'IA e Innovación', en: 'AI & Innovation', path: '/categoria/ia', icon: Cpu },
];

const Index = () => {
  const [articles, setArticles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const { language } = useLanguageStore();
  const isEn = language === 'en';

  useEffect(() => {
    loadArticles();
  }, [language]);

  async function loadArticles() {
    setIsLoading(true);
    try {
      const articlesData = await fetchArticles(language);
      if (articlesData && articlesData.length > 0) {
        setArticles(articlesData);
      } else {
        loadMockArticles();
      }
    } catch {
      loadMockArticles();
    } finally {
      setIsLoading(false);
    }
  }

  const loadMockArticles = () => {
    const mockArticles = getMockArticles(language);
    setTimeout(() => {
      setArticles(mockArticles);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-monarca-cream relative">
      <Navigation />

      <Hero />

      {/* Category Navigation Bar */}
      <div className="bg-white border-b border-monarca-amber/20">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-2 overflow-x-auto py-3 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.path}
                to={cat.path}
                className="flex-shrink-0 inline-flex min-h-[44px] items-center px-4 text-sm font-medium rounded-full border border-monarca-amber/25 text-monarca-gray hover:bg-monarca-terracotta hover:text-white hover:border-monarca-terracotta transition-colors duration-200"
              >
                {isEn ? cat.en : cat.es}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto">
        <ResponsiveSearchBar />
      </div>

      {/* Articles — Selección de hoy */}
      <div id="articles">
        <ArticleSection articles={articles} isLoading={isLoading} />
      </div>

      <PuertoVallartaDirectorySection />

      {/* Puerto Vallarta Print Edition Feature */}
      <div className="bg-gradient-to-br from-monarca-terracotta to-monarca-black text-white">
        <div className="container mx-auto px-6 py-16 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-monarca-amber text-monarca-black text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded mb-4">
                {isEn ? 'Print Edition · Puerto Vallarta' : 'Edición Impresa · Puerto Vallarta'}
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 leading-tight">
                {isEn
                  ? 'Our collector print issue celebrates Puerto Vallarta'
                  : 'Nuestra edición impresa de colección celebra Puerto Vallarta'}
              </h2>
              <p className="text-white/80 mb-4">
                {isEn
                  ? 'Spotlighting the painters of Zona Romántica, Pacific musicians, Jalisco chefs, and the craft communities shaping PV.'
                  : 'Destacamos a los pintores de la Zona Romántica, músicos del Pacífico, chefs de Jalisco y comunidades creativas de PV.'}
              </p>
              <p className="text-white/70 mb-6 text-sm">
                {isEn
                  ? 'Distributed across boutique hotels, galleries, and cultural spaces in Puerto Vallarta. Limited bilingual run.'
                  : 'Distribuida en hoteles boutique, galerías y espacios culturales de Puerto Vallarta. Tiraje bilingüe limitado.'}
              </p>
              <div className="flex gap-3 flex-wrap">
                <Link to="/primera-edicion">
                  <Button className="bg-white text-monarca-terracotta hover:bg-white/90 font-bold min-h-[44px]">
                    {isEn ? 'Explore the Issue' : 'Explorar la Edición'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                <div className="font-display text-3xl font-black text-monarca-amber mb-1">PV</div>
                <div className="text-white/70 text-sm">{isEn ? 'Puerto Vallarta, Jalisco' : 'Puerto Vallarta, Jalisco'}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                <div className="font-display text-3xl font-black text-white mb-1">ES/EN</div>
                <div className="text-white/70 text-sm">{isEn ? 'Bilingual edition' : 'Edición bilingüe'}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                <div className="font-display text-3xl font-black text-white mb-1">~30</div>
                <div className="text-white/70 text-sm">{isEn ? 'Pages per issue' : 'Páginas por número'}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                <div className="font-display text-3xl font-black text-monarca-amber mb-1">Print</div>
                <div className="text-white/70 text-sm">{isEn ? 'Hotels & galleries' : 'Hoteles y galerías'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Papel Privado / Membresía teaser */}
      <div className="bg-monarca-cream border-y border-monarca-amber/20">
        <div className="container mx-auto px-6 py-14 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <Lock className="h-4 w-4 text-monarca-terracotta" />
            <span className="text-xs font-black uppercase tracking-widest text-monarca-terracotta">
              {isEn ? 'Exclusive · Members Only' : 'Exclusivo · Solo para Miembros'}
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-monarca-black mb-3 leading-tight">
            Papel Privado
          </h2>
          <p className="text-monarca-gray mb-6 max-w-xl mx-auto">
            {isEn
              ? 'A private cultural dossier for hotels, collectors, and brands investing in Mexico\'s creative economy. By invitation or membership.'
              : 'Un dossier cultural privado para hoteles, coleccionistas y marcas que apuestan por la economía creativa de México. Solo por invitación o membresía.'}
          </p>
          <Link to="/papel-privado">
            <Button className="bg-monarca-black text-white hover:bg-monarca-terracotta font-semibold px-8 min-h-[44px]">
              {isEn ? 'Learn more about Papel Privado' : 'Conoce el Papel Privado'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* About Section */}
      <div id="about" className="bg-white">
        <div className="container mx-auto px-6 py-16 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-monarca-amber/20 text-monarca-terracotta text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
                {isEn ? 'About Us' : 'Quiénes Somos'}
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-monarca-black mb-4 leading-tight">
                {isEn
                  ? 'Born in Barrio Santa María, Mexico City'
                  : 'Nacida en el Barrio Santa María, Ciudad de México'}
              </h2>
              <p className="text-monarca-gray mb-6">
                {isEn
                  ? 'As a KUPURI Media publication, La Monarca Internacional covers the artists, musicians, conservationists, and designers building sustainable culture across Mexico and Latin America.'
                  : 'Como publicación de KUPURI Media, La Monarca Internacional cubre a los artistas, músicos, conservacionistas y diseñadores que construyen cultura sustentable en México y Latinoamérica.'}
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <Heart className="h-4 w-4 text-monarca-terracotta" />
                  <span className="text-sm text-monarca-gray">
                    {isEn ? 'Constructive journalism' : 'Periodismo constructivo'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-monarca-terracotta" />
                  <span className="text-sm text-monarca-gray">
                    {isEn ? 'Community-centred' : 'La comunidad primero'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-monarca-terracotta" />
                  <span className="text-sm text-monarca-gray">
                    {isEn ? 'A KUPURI Media publication' : 'Publicación de KUPURI Media'}
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-monarca-terracotta text-white rounded-2xl p-8">
              <span className="inline-block bg-white/20 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
                {isEn ? 'KUPURI Media · Partnerships' : 'KUPURI Media · Alianzas'}
              </span>
              <h3 className="font-display text-2xl font-bold mb-3">
                {isEn ? 'Partner with La Monarca' : '¿Trabajamos juntos?'}
              </h3>
              <p className="text-white/85 text-sm mb-6 leading-relaxed">
                {isEn
                  ? 'Editorial features, print placements, and bilingual cultural campaigns for boutique hotels, galleries, and sustainable brands.'
                  : 'Reportajes editoriales, presencia en edición impresa y campañas culturales bilingües para hoteles boutique, galerías y marcas sustentables.'}
              </p>
              <div className="flex gap-3 flex-wrap">
                <Link to="/trabaja-con-nosotros">
                  <Button className="bg-white text-monarca-terracotta hover:bg-white/90 font-bold min-h-[44px]">
                    {isEn ? 'Work With Us' : 'Trabaja Con Nosotros'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/suscribirse">
                  <Button variant="outline" className="border-white text-white hover:bg-white/10 min-h-[44px]">
                    {isEn ? 'Subscribe' : 'Suscribirse'}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <NewsletterSubscription />

      <Footer />
    </div>
  );
};

export default Index;
