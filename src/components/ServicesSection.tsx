'use client';

import React from 'react';
import Image from 'next/image';

interface ServiceItem {
  id: string;
  title: string;
  desc: string;
  ctaText: string;
  ctaLink: string;
  imgSrc: string;
  badge: string;
  badgeIcon: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'impression-3d',
    title: 'Impression 3D FDM & Résine',
    desc: 'Envoyez-nous vos fichiers STL/OBJ ou vos idées. Impression haute précision en PLA, PETG, ABS ou résine haute définition.',
    ctaText: 'Demander un devis →',
    ctaLink: 'https://wa.me/21646595833?text=Bonjour%203D%20Craft,%20je%20souhaite%20un%20devis%20pour%20une%20Impression%203D',
    imgSrc: '/assets/services/3d-printer.jpg',
    badge: 'FDM & SLA',
    badgeIcon: '🖨️'
  },
  {
    id: 'conception-cad',
    title: 'Modélisation & Conception CAD',
    desc: 'Vous n\'avez pas de modèle 3D ? Nous concevons votre projet sur mesure d\'après un croquis, des cotes réelles ou une simple photo.',
    ctaText: 'Consulter nos designers →',
    ctaLink: 'https://wa.me/21646595833?text=Bonjour%203D%20Craft,%20j\'ai%20besoin%20d\'une%20modélisation%20CAD',
    imgSrc: '/assets/services/cad-conception.jpg',
    badge: 'SolidWorks',
    badgeIcon: '📐'
  },
  {
    id: 'prototypage-rapide',
    title: 'Prototypage Rapide',
    desc: 'Idéal pour les startups, inventeurs et étudiants : validez vos pièces mécaniques, boîtiers électroniques et designs en 24h à 48h.',
    ctaText: 'Lancer un prototype →',
    ctaLink: 'https://wa.me/21646595833?text=Bonjour%203D%20Craft,%20je%20souhaite%20lancer%20un%20prototypage%20rapide',
    imgSrc: '/assets/services/cad-conception.jpg',
    badge: 'Express 24h',
    badgeIcon: '⚡'
  },
  {
    id: 'scan-3d',
    title: 'Scan 3D & Rétro-conception',
    desc: 'Numérisez un objet physique réel pour le reproduire à l\'identique sous Blender, le réparer ou l\'adapter à un nouvel usage sur mesure.',
    ctaText: 'En savoir plus →',
    ctaLink: 'https://wa.me/21646595833?text=Bonjour%203D%20Craft,%20je%20suis%20intéressé%20par%20le%20Scan%203D',
    imgSrc: '/assets/services/blender-scan.png',
    badge: 'Blender 3D',
    badgeIcon: '🔍'
  },
  {
    id: 'petites-series',
    title: 'Petites Séries & Fabrication',
    desc: 'Production en petite et moyenne série pour entreprises : goodies d\'entreprise, événements et pièces détachées sans coût d\'outillage ni moule.',
    ctaText: 'Tarifs entreprise →',
    ctaLink: 'https://wa.me/21646595833?text=Bonjour%203D%20Craft,%20je%20souhaite%20un%20devis%20pour%20une%20série%20de%20pièces',
    imgSrc: '/assets/services/3d-printer.jpg',
    badge: 'Pro / B2B',
    badgeIcon: '🏭'
  },
  {
    id: 'cadeaux-goodies',
    title: 'Cadeaux & Goodies Personnalisés',
    desc: 'Lithophanies photo rétroéclairées, porte-clés personnalisés avec prénom ou plaque, trophées sur mesure et décors uniques pour toutes occasions.',
    ctaText: 'Commander un cadeau →',
    ctaLink: 'https://wa.me/21646595833?text=Bonjour%203D%20Craft,%20je%20veux%20créer%20un%20cadeau%20personnalisé',
    imgSrc: '/assets/services/blender-scan.png',
    badge: 'Cadeaux',
    badgeIcon: '🎁'
  }
];

export default function ServicesSection() {
  return (
    <section className="py-20 bg-white border-b border-slate-200" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-emerald-600 font-extrabold text-xs uppercase tracking-widest bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200">
            Expertise & Savoir-faire
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
            🛠️ Nos Services <span className="text-emerald-600">Sur Mesure</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            De la pièce unique au projet d'ingénierie, découvrez toutes les solutions de notre atelier
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((s) => (
            <div 
              key={s.id}
              className="group flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-emerald-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image banner */}
              <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                <Image 
                  src={s.imgSrc} 
                  alt={s.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/20 to-transparent" />
                
                {/* Floating pill badge */}
                <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full shadow-sm text-xs font-bold text-slate-800">
                  <span>{s.badgeIcon}</span>
                  <span>{s.badge}</span>
                </div>
              </div>

              {/* Text content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-emerald-600 transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {s.desc}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-slate-100">
                  <a 
                    href={s.ctaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-extrabold text-emerald-600 hover:text-emerald-700 transition-colors"
                  >
                    {s.ctaText}
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
