import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { CheckCircle2, Layers } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';

interface Project {
  number: string;
  title: string;
  category: string;
  badge: string;
  description: string;
  highlights: string[];
  stack: string[];
  secondaryImg?: string;
  secondaryAlt?: string;
  mainImg: string;
  mainAlt: string;
  link: string;
}

const BASE = import.meta.env.BASE_URL;

const PROJECTS: Project[] = [
  {
    number: '01',
    title: 'BirEmek Mobil Uygulaması',
    category: 'Üretim Seviyesi • Tek Mühendis',
    badge: 'App Store & Google Play',
    description:
      'Backend, frontend ve sunucu altyapısı dahil olmak üzere projedeki tek mühendis olarak sıfırdan tasarlayıp geliştirdiğim, hem App Store hem Google Play mağazalarında yayına alınan canlı mobil platform.',
    highlights: [
      'App Store Connect teknik inceleme sürecinin tek başına yönetilmesi ve yayını engelleyen kritik çökme (crash) hatalarının giderilmesi',
      'Gerçek zamanlı veri akışı ve kararlı uygulama performansı için REST API ve backend servislerinin uçtan uca geliştirilmesi',
      'iOS ve Android platformlarında tek kod tabanıyla yüksek performanslı kullanıcı deneyimi ve sunucu yönetimi',
    ],
    stack: ['Flutter', 'REST API', 'Cloud Backend', 'App Store Connect', 'Google Play'],
    mainImg: `${BASE}biremek_mockup.jpg`,
    mainAlt: 'BirEmek mobil uygulaması ekranları',
    link: 'https://github.com/anilmetey',
  },
  {
    number: '02',
    title: 'Klinik Karar Destek Asistanı',
    category: 'Health-Tech Yapay Zeka',
    badge: 'ASP.NET Core & Python PyTorch',
    description:
      'Veriye dayalı teşhis öngörüleri sunmak amacıyla ASP.NET Core, Python (PyTorch) ve SQL Server ile mimarisi kurulan, TÜBİTAK teknoloji yarışmasında ön değerlendirme aşamasını başarıyla geçen sağlık platformu.',
    highlights: [
      'Backend servisleri ile yapay zeka çıkarım motoru (inference engine) arasında kesintisiz veri aktarımı sağlayan ölçeklenebilir RESTful API',
      'PyTorch derin öğrenme modeli ile klinik güven skoru ve teşhis öngörüsü analitiği',
      'SQL Server tabanlı yapılandırılmış hasta ve klinik veri yönetimi',
    ],
    stack: ['ASP.NET Core', 'Python', 'PyTorch', 'SQL Server', 'RESTful API'],
    mainImg: `${BASE}klinik_ai_mockup.jpg`,
    mainAlt: 'Klinik Karar Destek Asistanı dashboard arayüzü',
    link: 'https://github.com/anilmetey',
  },
  {
    number: '03',
    title: 'SemptomAI & NotTrack API',
    category: 'Mobil Sağlık & Katmanlı REST Mimarisi',
    badge: 'Gerçek Zamanlı Analiz • EF Core & JWT',
    description:
      '14 haftalık geliştirme döngüsünde optimize edilen gerçek zamanlı mobil sağlık asistanı SemptomAI ile Entity Framework Core ve katmanlı mimariyle geliştirilen JWT doğrulamalı NotTrack REST API.',
    highlights: [
      'SemptomAI: Hızlı ve doğru geri bildirim sunan gerçek zamanlı semptom analiz algoritmaları',
      'NotTrack API: Swagger UI dokümantasyonu, JWT kimlik doğrulama ve katmanlı backend yapısı',
    ],
    stack: ['SemptomAI', 'Entity Framework Core', 'JWT Auth', 'Swagger UI', 'SQL Server'],
    secondaryImg: `${BASE}nottrack_api_mockup.jpg`,
    secondaryAlt: 'NotTrack REST API Swagger UI ve katmanlı mimari',
    mainImg: `${BASE}semptomai_mockup.jpg`,
    mainAlt: 'SemptomAI Health mobil uygulama ekranları',
    link: 'https://github.com/anilmetey',
  },
];

interface ProjectCardProps {
  project: Project;
  index: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  progress,
  range,
  targetScale,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="min-h-[82vh] flex items-center justify-center sticky top-16 md:top-24"
    >
      <motion.div
        style={{
          scale,
          top: `${index * 24}px`,
        }}
        className="relative w-full max-w-6xl rounded-[32px] sm:rounded-[44px] md:rounded-[52px] border-2 border-[#D7E2EA]/80 bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col justify-between gap-4 sm:gap-6 shadow-2xl overflow-hidden"
      >
        {/* Üst Başlık Satırı */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D7E2EA]/20 pb-4">
          <div className="flex items-center gap-4 sm:gap-6">
            <span
              className="font-black text-white leading-none select-none tracking-tight"
              style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.25rem)' }}
            >
              {project.number}
            </span>

            <div>
              <div className="text-[11px] sm:text-xs uppercase tracking-widest text-[#B600A8] font-semibold">
                {project.category} &bull; {project.badge}
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-tight text-white">
                {project.title}
              </h3>
            </div>
          </div>

          <LiveProjectButton label="Projeyi İncele" href={project.link} />
        </div>

        {/* İki Kolonlu Özgün İçerik + Özgün Mockup Izgarası */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 flex-1 items-stretch">
          {/* Sol Kolon (%42): Mühendislik Özeti & İkincil Ekran */}
          <div className="md:col-span-5 flex flex-col gap-4 justify-between">
            <div className="flex-1 rounded-[24px] sm:rounded-[30px] bg-[#13151A] border border-white/10 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-cyan-400">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Mühendislik Mimarisi</span>
                </div>
                <p className="text-xs sm:text-sm text-[#D7E2EA]/85 font-light leading-relaxed">
                  {project.description}
                </p>
                <ul className="space-y-2 pt-1">
                  {project.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-[#D7E2EA]/75 leading-snug">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-mono text-white/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.secondaryImg && (
              <div className="w-full aspect-[16/9] rounded-[24px] sm:rounded-[30px] overflow-hidden bg-[#16181D] border border-white/10">
                <img
                  src={project.secondaryImg}
                  alt={project.secondaryAlt ?? project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            )}
          </div>

          {/* Sağ Kolon (%58): Ana Özel Üretilmiş Mockup */}
          <div className="md:col-span-7 w-full min-h-[220px] rounded-[24px] sm:rounded-[32px] md:rounded-[36px] overflow-hidden bg-[#16181D] border border-white/10 flex items-center justify-center">
            <img
              src={project.mainImg}
              alt={project.mainAlt}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 px-4 sm:px-6 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28"
    >
      {/* Başlık */}
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28 select-none"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          PROJELER
        </h2>
      </FadeIn>

      {/* Yapışkan Kart Listesi */}
      <div className="relative flex flex-col gap-12 sm:gap-16">
        {PROJECTS.map((project, index) => {
          const targetScale = 1 - (PROJECTS.length - 1 - index) * 0.03;
          const range: [number, number] = [
            index * (1 / PROJECTS.length),
            1,
          ];

          return (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
              progress={scrollYProgress}
              range={range}
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </section>
  );
};

export default ProjectsSection;
