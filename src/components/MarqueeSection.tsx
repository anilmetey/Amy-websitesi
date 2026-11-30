import React from 'react';

interface ShowcaseItem {
  src: string;
  tag: string;
  title: string;
  subtitle: string;
}

const BASE = import.meta.env.BASE_URL;

const ROW_1: ShowcaseItem[] = [
  {
    src: `${BASE}biremek_mockup.jpg`,
    tag: 'Mobil • App Store & Play Store',
    title: 'BirEmek Mobil Platformu',
    subtitle: 'Uçtan Uca Mobil, Backend API & Sunucu',
  },
  {
    src: `${BASE}semptomai_mockup.jpg`,
    tag: 'Mobil Sağlık • AI Analiz',
    title: 'SemptomAI Health',
    subtitle: 'Gerçek Zamanlı Semptom Analiz Algoritmaları',
  },
  {
    src: `${BASE}bluesense_android_mockup.jpg`,
    tag: 'Android • Kotlin & Compose',
    title: 'BlueSense Mobil Arayüz',
    subtitle: 'Jetpack Compose, Firebase & REST Entegrasyonu',
  },
  {
    src: `${BASE}klinik_ai_mockup.jpg`,
    tag: 'PyTorch & ASP.NET Core',
    title: 'Klinik Karar Destek',
    subtitle: 'Yapay Zeka Destekli Teşhis & Çıkarım Motoru',
  },
  {
    src: `${BASE}nottrack_api_mockup.jpg`,
    tag: 'RESTful API • EF Core',
    title: 'NotTrack Backend Mimarisi',
    subtitle: 'Katmanlı Mimari, JWT Auth & Swagger UI',
  },
];

const ROW_2: ShowcaseItem[] = [
  {
    src: `${BASE}bluesense_android_mockup.jpg`,
    tag: 'MVVM • Android SDK',
    title: 'BlueSense Gerçek Zamanlı Akış',
    subtitle: 'Özel Compose Bileşenleri & Uçtan Uca Test',
  },
  {
    src: `${BASE}klinik_ai_mockup.jpg`,
    tag: 'Health-Tech & Derin Öğrenme',
    title: 'Klinik Karar Destek Asistanı',
    subtitle: 'SQL Server & Python (PyTorch) Entegrasyonu',
  },
  {
    src: `${BASE}nottrack_api_mockup.jpg`,
    tag: 'C# • ASP.NET Core',
    title: 'NotTrack REST API',
    subtitle: 'Entity Framework Core & Güvenli Endpointler',
  },
  {
    src: `${BASE}semptomai_mockup.jpg`,
    tag: 'Sağlık Teknolojileri',
    title: 'SemptomAI Sağlık Asistanı',
    subtitle: '14 Haftalık Mimari & Sistem Optimizasyonu',
  },
  {
    src: `${BASE}biremek_mockup.jpg`,
    tag: 'Üretim Seviyesi Yayın',
    title: 'BirEmek İş & İstihdam',
    subtitle: 'App Store Connect & Crash-Free Performans',
  },
];

interface MarqueeRowProps {
  items: ShowcaseItem[];
  direction: 'left' | 'right';
  accentClass: string;
  rowKey: string;
}

const MarqueeRow: React.FC<MarqueeRowProps> = ({ items, direction, accentClass, rowKey }) => {
  const animClass = direction === 'right' ? 'animate-marquee-right' : 'animate-marquee-left';

  return (
    <div className="w-full overflow-hidden">
      <div className={`flex gap-4 w-max ${animClass} hover:[animation-play-state:paused]`}>
        {[...items, ...items, ...items].map((item, idx) => (
          <div
            key={`${rowKey}-${idx}`}
            className="relative group w-[280px] sm:w-[390px] aspect-[16/9] rounded-2xl overflow-hidden bg-[#16181D] flex-shrink-0 border border-white/10 shadow-lg"
          >
            <img
              src={item.src}
              alt={item.title}
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent flex flex-col justify-end p-3.5 sm:p-4">
              <span className={`text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider ${accentClass}`}>
                {item.tag}
              </span>
              <span className="text-sm font-bold text-white uppercase tracking-tight leading-tight mt-0.5">
                {item.title}
              </span>
              <span className="text-[11px] text-[#D7E2EA]/80 font-light truncate mt-0.5">
                {item.subtitle}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const MarqueeSection: React.FC = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#0C0C0C] pt-14 sm:pt-20 md:pt-28 pb-12">
      {/* Subtle edge fade overlays for infinite smooth transition */}
      <div className="hidden sm:block absolute left-0 inset-y-0 w-24 md:w-36 bg-gradient-to-r from-[#0C0C0C] to-transparent z-10 pointer-events-none" />
      <div className="hidden sm:block absolute right-0 inset-y-0 w-24 md:w-36 bg-gradient-to-l from-[#0C0C0C] to-transparent z-10 pointer-events-none" />

      <div className="flex flex-col gap-4">
        <MarqueeRow items={ROW_1} direction="right" accentClass="text-fuchsia-400" rowKey="row1" />
        <MarqueeRow items={ROW_2} direction="left" accentClass="text-cyan-400" rowKey="row2" />
      </div>
    </section>
  );
};

export default MarqueeSection;
