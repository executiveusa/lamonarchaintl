import React, { useState } from "react";
import { MapPin, Sparkles, Compass, Utensils, Palette, Leaf, ExternalLink } from "lucide-react";
import { useLanguageStore } from "@/services/articleService";

interface DirectoryListing {
  id: string;
  name: string;
  neighborhood: string;
  category: "eco" | "gastronomia" | "arte" | "experiencias";
  tier: "featured" | "editorial";
  summaryEs: string;
  summaryEn: string;
  highlightEs: string;
  highlightEn: string;
}

const PV_DIRECTORY: DirectoryListing[] = [
  {
    id: "jardines-botanicos-pv",
    name: "Vallarta Botanical Garden",
    neighborhood: "Cabo Corrientes · Sur",
    category: "eco",
    tier: "featured",
    summaryEs:
      "Santuario de orquídeas nativas, bosque de niebla y observación de colibríes reconocido internacionalmente como joya del ecoturismo en Jalisco.",
    summaryEn:
      "Internationally acclaimed sanctuary of native orchids, cloud forest trails, and hummingbird conservation along the Horcones River canyon.",
    highlightEs: "Destacado Editorial · Visita matutina recomendada",
    highlightEn: "Editorial Spotlight · Morning visit recommended",
  },
  {
    id: "la-pizza-cubana-pv",
    name: "La Pizza Cubana",
    neighborhood: "Puerto Vallarta",
    category: "gastronomia",
    tier: "featured",
    summaryEs:
      "Horno de leña de ladrillo, bordes de queso caramelizado y salsa criolla cocida lentamente: tradición pizzera artesanal en el corazón de la bahía.",
    summaryEn:
      "Brick wood-fired oven, golden caramelized cheese edges, and slow-simmered criollo sauce — artisanal neighborhood craft in Puerto Vallarta.",
    highlightEs: "Socio Gastronómico · Horno de leña",
    highlightEn: "Culinary Partner · Brick wood oven",
  },
  {
    id: "indigo-azul-semillas",
    name: "Indigo Azul · Semillas de Herencia",
    neighborhood: "Jalisco · Envíos a todo México",
    category: "eco",
    tier: "featured",
    summaryEs:
      "Boutique de 159 variedades de semillas raras y de herencia documentadas sobre por sobre con guías de cultivo adaptadas al clima mexicano.",
    summaryEn:
      "Boutique archive of 159 rare and heirloom seed varieties documented packet by packet with growing guides tailored for Mexico.",
    highlightEs: "Colección 01 · Agricultura regenerativa",
    highlightEn: "Collection 01 · Regenerative gardening",
  },
  {
    id: "artwalk-centro-pv",
    name: "Centro Histórico ArtWalk & Galerías",
    neighborhood: "Centro · Zona Romántica",
    category: "arte",
    tier: "editorial",
    summaryEs:
      "Recorrido nocturno por galerías independientes de pintura, escultura huichol, cerámica contemporánea y talleres de artistas residentes.",
    summaryEn:
      "Evening circuit through independent galleries showcasing contemporary Mexican painting, Wixárika art, ceramics, and resident studios.",
    highlightEs: "Temporada Cultural · Miércoles por la tarde",
    highlightEn: "Cultural Season · Wednesday evenings",
  },
  {
    id: "versalles-corredor-gastronomico",
    name: "Corredor Gastronómico Colonia Versalles",
    neighborhood: "Colonia Versalles",
    category: "gastronomia",
    tier: "editorial",
    summaryEs:
      "El barrio culinario de mayor crecimiento en Puerto Vallarta: panaderías de masa madre, cocinas de autor, cafés de especialidad y barras de vino natural.",
    summaryEn:
      "Puerto Vallarta's fastest-rising culinary neighborhood: sourdough bakeries, chef-driven kitchens, specialty coffee roasters, and natural wine bars.",
    highlightEs: "Guía de Barrio · Cocina contemporánea",
    highlightEn: "Neighborhood Guide · Contemporary dining",
  },
  {
    id: "verified-vallarta-concierge",
    name: "Verified Vallarta · Experiencias Privadas",
    neighborhood: "Bahía de Banderas",
    category: "experiencias",
    tier: "featured",
    summaryEs:
      "Tours privados, encuentros curados y anfitriones locales verificados en persona para viajeros exigentes y villas de lujo.",
    summaryEn:
      "Private tours, curated gatherings, and in-person vetted local hosts for discerning travelers and luxury villa concierges.",
    highlightEs: "Red de Confianza · Concierge & Turismo",
    highlightEn: "Trust Network · Concierge & Tourism",
  },
];

const FILTER_TABS = [
  { id: "all", es: "Todo Puerto Vallarta", en: "All Puerto Vallarta" },
  { id: "eco", es: "Ecoturismo & Naturaleza", en: "Eco-Tourism & Nature" },
  { id: "gastronomia", es: "Gastronomía", en: "Gastronomy" },
  { id: "arte", es: "Arte & Cultura", en: "Art & Culture" },
  { id: "experiencias", es: "Experiencias Privadas", en: "Private Experiences" },
] as const;

export default function PuertoVallartaDirectorySection() {
  const { language } = useLanguageStore();
  const isEn = language === "en";
  const [filter, setFilter] = useState<(typeof FILTER_TABS)[number]["id"]>("all");

  const items =
    filter === "all"
      ? PV_DIRECTORY
      : PV_DIRECTORY.filter((item) => item.category === filter);

  const iconFor = (cat: DirectoryListing["category"]) => {
    switch (cat) {
      case "eco":
        return <Leaf className="h-4 w-4 text-emerald-700" />;
      case "gastronomia":
        return <Utensils className="h-4 w-4 text-amber-700" />;
      case "arte":
        return <Palette className="h-4 w-4 text-rose-700" />;
      default:
        return <Compass className="h-4 w-4 text-indigo-700" />;
    }
  };

  return (
    <section
      id="directorio-vallarta"
      className="border-y border-stone-200 bg-white py-16 text-stone-900"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
              <Sparkles className="h-3.5 w-3.5" />
              {isEn
                ? "La Monarca Curated Directory · Puerto Vallarta"
                : "Directorio Curado La Monarca · Puerto Vallarta"}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">
              {isEn
                ? "The essential guide to Puerto Vallarta's culture, kitchens & eco-sanctuaries"
                : "La guía esencial de cultura, cocinas y santuarios en Puerto Vallarta"}
            </h2>
          </div>
          <a
            href="/trabaja-con-nosotros"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-800 underline underline-offset-4 hover:text-amber-950"
          >
            {isEn ? "Feature your business in La Monarca" : "Anuncia tu negocio en La Monarca"}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                filter === tab.id
                  ? "border-stone-950 bg-stone-950 text-white"
                  : "border-stone-300 bg-stone-50 text-stone-700 hover:border-stone-950"
              }`}
            >
              {isEn ? tab.en : tab.es}
            </button>
          ))}
        </div>

        {/* Directory Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-stone-200 bg-[#faf8f4] p-6 transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                  <span className="inline-flex items-center gap-1.5 font-medium text-stone-700">
                    {iconFor(item.category)}
                    <MapPin className="h-3 w-3" />
                    {item.neighborhood}
                  </span>
                  {item.tier === "featured" && (
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-900">
                      {isEn ? "Featured" : "Destacado"}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-xl font-bold text-stone-950">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {isEn ? item.summaryEn : item.summaryEs}
                </p>
              </div>
              <p className="mt-5 border-t border-stone-200 pt-3 text-xs font-medium text-amber-900">
                {isEn ? item.highlightEn : item.highlightEs}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
