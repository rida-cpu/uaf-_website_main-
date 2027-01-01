'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Clock, ExternalLink } from 'lucide-react';

interface CampusEventsSectionProps {
  onOpenCalculator: () => void;
  onSelectEvent?: (eventId: string) => void;
}

interface LatestNewsStory {
  id: string;
  title: string;
  date: string;
  category: string;
  image: string;
  description: string;
  link: string;
  details?: string[];
}

export const LATEST_NEWS: LatestNewsStory[] = [
  {
    id: 'news-2224',
    title: 'UAF celebrates its 29th Convocation',
    date: '25 Nov 2026',
    category: 'Convocation',
    image: '/banners/convo.jpeg',
    description: 'UAF conferred degrees on 10,694 graduates at its 29th Convocation, celebrating their achievements and the next generation of leaders.',
    link: 'https://web.uaf.edu.pk/News/NewsDetail/2224'
  },
  {
    id: 'news-2236',
    title: 'UAF hosts livestock breeding festival with Azerbaijani delegation',
    date: '20 Dec 2026',
    category: 'Livestock & Agriculture',
    image: 'https://web.uaf.edu.pk/UploadFiles/News/3bcf258c-0e1a-4be1-979e-3de6368a99c5.JPG',
    description: 'A livestock breeding festival at UAF brought together policymakers, experts, breeders, and an Azerbaijani delegation to showcase animal breeds and advance livestock productivity.',
    link: 'https://web.uaf.edu.pk/News/NewsDetail/2236'
  },
  {
    id: 'news-quaid-tribute',
    title: 'UAF community remembers Quaid-e-Azam Muhammad Ali Jinnah',
    date: '',
    category: 'Campus Events',
    image: '/banners/ban4.jpeg',
    description: 'Students and staff gathered for a 150th birth anniversary tribute hosted by Majlis-e-Quaid-o-Iqbal at UAF.',
    link: '/?page=news-detail&id=quaid-tribute',
    details: [
      'The University of Agriculture, Faisalabad community gathered to remember Quaid-e-Azam Muhammad Ali Jinnah on the occasion of his 150th birth anniversary.',
      'The tribute was hosted by Majlis-e-Quaid-o-Iqbal at UAF and brought students and staff together to reflect on his legacy.'
    ]
  },
  {
    id: 'news-somali-delegation',
    title: 'Somali National University Delegate Visits UAF',
    date: '18 Dec 2026',
    category: 'International Collaboration',
    image: '/banners/ban1.jpeg',
    description: 'Dr. Farah Abdikarim met the Vice Chancellor and senior officials to explore academic and research collaboration between UAF and Somali National University.',
    link: 'https://www.facebook.com/UniversityOfAgricultureFaisalabadPakistan/',
    details: [
      'Dr. Farah Abdikarim, Director of International Cooperation at Somali National University, visited the University of Agriculture, Faisalabad, to explore academic collaboration and strengthen institutional links.',
      'He met Vice Chancellor Prof. Dr. Zulfiqar Ali and senior university officials to discuss academic and research interests shared by both universities.',
      'The visit focused on research collaboration, stronger institutional links, and opportunities for knowledge exchange between UAF and Somali National University.'
    ]
  },
  {
    id: 'news-2233',
    title: 'Chinese delegation visits UAF to explore agricultural cooperation',
    date: '14 Dec 2026',
    category: 'International Collaboration',
    image: '/banners/ban3.jpeg',
    description: 'Chinese business representatives and academicians met UAF scientists to discuss research, technology transfer, agricultural trade, and new opportunities for Pakistan-China cooperation.',
    link: 'https://web.uaf.edu.pk/News/NewsDetail/2233',
    details: [
      'Pakistan and China are exploring cooperation in agriculture and livestock, with a focus on technology transfer, research collaboration, agricultural trade, and industrial modernisation.',
      'A Chinese delegation of business representatives and academicians met UAF scientists in the university’s Syndicate Room. Attendees included Punjab Higher Education Commission Chairperson Prof. Dr. Iqrar Ahmad Khan, UAF Vice Chancellor Prof. Dr. Zulfiqar Ali, HBL Agri Services CEO Amir Aziz, STZA Executive Director Aamer Saleemi, and university deans and directors.',
      'The delegation included representatives from IFS Green Accelerator, Shanghai Green Technology Reserve Bank, the Institute of Crop Sciences at CAAS, Nanjing Agricultural University, Dayu Irrigation Group, and Hunan Yidao Supply Chain Management Co.',
      'Speakers discussed opportunities in crop sciences, livestock development, and modern agricultural technologies. UAF’s Vice Chancellor highlighted its Agriculture Technology Zone and Agriculture Tech Park as platforms connecting research, investors, entrepreneurs, and industry.',
      'UAF shared that about 120 faculty members have trained at Chinese institutions and that 15 joint research projects are underway. Its Confucius Institute also supports educational and cultural exchange.',
      'The discussion covered soybean development, including UAF’s registered heat-tolerant, short-duration soybean lines and plans to expand production.',
      'Delegates expressed interest in collaboration in agriculture, dairy, seed development, processing, and supply-chain modernisation, including possible joint ventures.',
      'The delegation visited UAF research and innovation facilities, including the Seed Processing Centre, Water Management Research Centre, Centre for Advanced Studies, Pak-Korea Nutrition Centre, Bioenergy Research Centre, and Confucius Institute.'
    ]
  },
  {
    id: 'news-food-safety-seminar',
    title: 'UAF and Punjab Food Authority support food startup safety',
    date: '',
    category: 'Food Safety',
    image: '/banners/ban5.jpeg',
    description: 'A seminar and panel discussion at the CAS Auditorium focused on food safety compliance for startups.',
    link: '/?page=news-detail&id=food-safety-seminar',
    details: [
      'The Business Incubation Center at the University of Agriculture, Faisalabad partnered with the Punjab Food Authority for an interactive seminar and panel discussion.',
      'The event focused on helping food startups understand and strengthen food safety compliance.'
    ]
  }
];

const ORDERED_LATEST_NEWS = [...LATEST_NEWS].sort((a, b) => {
  const dateA = a.date ? new Date(a.date).getTime() : 0;
  const dateB = b.date ? new Date(b.date).getTime() : 0;
  return dateB - dateA;
});

export const CampusEventsSection: React.FC<CampusEventsSectionProps> = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.08 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [autoPaused, setAutoPaused] = useState(false);

  useEffect(() => {
    if (autoPaused || LATEST_NEWS.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      const slider = sliderRef.current;
      const firstCard = slider?.firstElementChild as HTMLElement | null;
      if (!slider || !firstCard) return;
      const gap = Number.parseFloat(window.getComputedStyle(slider).columnGap) || 24;
      const step = firstCard.getBoundingClientRect().width + gap;
      const atEnd = slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 8;
      slider.scrollTo({ left: atEnd ? 0 : slider.scrollLeft + step, behavior: 'smooth' });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoPaused]);

  const scrollSlider = (direction: 'left' | 'right') => {
    const slider = sliderRef.current;
    if (!slider) return;
    slider.scrollBy({ left: direction === 'left' ? -slider.clientWidth * 0.85 : slider.clientWidth * 0.85, behavior: 'smooth' });
  };

  const goToSlide = (index: number) => {
    const slider = sliderRef.current;
    if (!slider) return;
    const maxScroll = Math.max(0, slider.scrollWidth - slider.clientWidth);
    const target = LATEST_NEWS.length > 1 ? maxScroll * (index / (LATEST_NEWS.length - 1)) : 0;
    slider.scrollTo({ left: target, behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} id="latest-events" className="py-10 sm:py-14 bg-[#f5f8fa] border-b border-[#e5eaee] overflow-hidden scroll-mt-24">
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-[translate,opacity] duration-1000 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}
        onMouseEnter={() => setAutoPaused(true)}
        onMouseLeave={() => setAutoPaused(false)}
        onFocus={() => setAutoPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setAutoPaused(false);
        }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-8 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-3 text-[#1e3a7a] text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[2px] uppercase">
              <span className="w-10 h-[3.5px] bg-[#e8a62a] inline-block" />
              <span>Latest News and Events</span>
            </div>
            <h2 className="font-serif-heading text-base sm:text-lg lg:text-xl font-bold text-[#18212b]">Stories and announcements from UAF</h2>
            <p className="text-xs sm:text-sm text-[#46505a] max-w-2xl">Recent announcements and highlights from across UAF.</p>
          </div>
          <div className="flex items-center gap-3 self-end md:self-auto">
            <button onClick={() => scrollSlider('left')} aria-label="Scroll left" className="w-11 h-11 rounded-full border border-[#cbd5e1] hover:border-[#1d4e89] hover:bg-[#1d4e89] hover:text-white text-stone-700 bg-white flex items-center justify-center transition-all cursor-pointer shadow-xs"><ArrowLeft className="w-5 h-5" /></button>
            <button onClick={() => scrollSlider('right')} aria-label="Scroll right" className="w-11 h-11 rounded-full border border-[#cbd5e1] hover:border-[#1d4e89] hover:bg-[#1d4e89] hover:text-white text-stone-700 bg-white flex items-center justify-center transition-all cursor-pointer shadow-xs"><ArrowRight className="w-5 h-5" /></button>
          </div>
        </div>
        <div
          ref={sliderRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Latest news and events stories"
          onScroll={(event) => {
            const slider = event.currentTarget;
            const maxScroll = slider.scrollWidth - slider.clientWidth;
            setActiveSlide(maxScroll > 0 ? Math.round((slider.scrollLeft / maxScroll) * (LATEST_NEWS.length - 1)) : 0);
          }}
          className="flex gap-6 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory scrollbar-none"
        >
          {ORDERED_LATEST_NEWS.map((item) => (
            <article key={item.id} className="min-w-[300px] sm:min-w-[340px] max-w-[350px] snap-start bg-white rounded-2xl overflow-hidden shadow-md border border-[#e5eaee] hover:border-[#1d4e89]/40 transition-all flex flex-col shrink-0 hover:-translate-y-2.5">
              <a href={'/?page=news-detail&id=' + item.id.replace('news-', '')} className="flex flex-col flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1e3a7a]">
                <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 bg-[#e8eef9] text-black text-[11px] font-bold tracking-wide uppercase rounded-md shadow-xs">{item.category}</span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    {item.date && <div className="flex items-center gap-2 text-xs text-[#8b95a1] font-semibold"><Clock className="w-3.5 h-3.5 text-black" /><span>{item.date}</span></div>}
                    <h3 className="font-serif-heading font-bold text-lg text-[#18212b] leading-snug line-clamp-2">{item.title}</h3>
                    <p className="text-xs sm:text-[13px] text-[#46505a] line-clamp-3 leading-relaxed">{item.description}</p>
                  </div>
                  <div className="pt-3 border-t border-[#e5eaee] flex items-center justify-between text-xs font-bold text-black">
                    <span>Read story</span><ExternalLink className="w-4 h-4 text-[#e8a62a]" />
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
        <div className="mt-1 flex items-center justify-center gap-2" role="group" aria-label="Choose news slide">
          {ORDERED_LATEST_NEWS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Show news slide ${index + 1}: ${item.title}`}
              aria-current={activeSlide === index ? 'true' : undefined}
              className={`h-2.5 rounded-full transition-all ${activeSlide === index ? 'w-7 bg-[#163887]' : 'w-2.5 bg-stone-300 hover:bg-[#c99738]'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
