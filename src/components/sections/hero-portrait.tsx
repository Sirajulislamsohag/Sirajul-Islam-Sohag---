'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Home, Hammer, Store, ShoppingCart } from 'lucide-react';
import { Counter } from '@/components/animations/counter';
import { ORBIT_SKILLS } from '@/lib/constants';

/** Industries served, shown as icon badges (no stock photos posing as clients). */
const CLIENT_INDUSTRIES = [
  { name: 'Home services', icon: Home, color: 'bg-amber-500' },
  { name: 'Contractors and roofing', icon: Hammer, color: 'bg-rose-500' },
  { name: 'Local businesses', icon: Store, color: 'bg-sky-500' },
  { name: 'E-commerce', icon: ShoppingCart, color: 'bg-emerald-500' },
];

/**
 * Round profile photo with orbiting tool icons and the "100+ Happy Clients" card.
 * Used in the homepage hero and on /google-ads-specialist.
 */
export function HeroPortrait({ alt = 'Sirajul Islam Sohag Google Ads expert and PPC consultant' }: { alt?: string } = {}) {
  const [radius, setRadius] = useState(240);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 480) setRadius(150);
      else if (w < 640) setRadius(168);
      else if (w < 768) setRadius(185);
      else if (w < 1024) setRadius(205);
      else if (w < 1168) setRadius(216);
      else if (w < 1280) setRadius(228);
      else if (w < 1536) setRadius(242);
      else setRadius(265);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    
    <div className="order-1 lg:order-2 relative flex items-center justify-center py-4 sm:py-6 lg:py-0 w-full overflow-visible my-10 lg:my-0 ">
      {/* Profile Image with Orbit */}
      <div 
        
        className="relative w-[230px] h-[230px] sm:w-[270px] sm:h-[270px] md:w-[320px] md:h-[320px] lg:w-[340px] lg:h-[340px] min-[1168px]:w-[360px] min-[1168px]:h-[360px] xl:w-[380px] xl:h-[380px] 2xl:w-[420px] 2xl:h-[420px] shrink-0"
      >
        {/* Glow Ring */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-accent to-secondary opacity-20 blur-2xl animate-pulse-glow" />
        
        {/* Image Container */}
        <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/10 shadow-2xl">
          <Image
            src="/siraj-hero.webp"
            alt={alt}
            fill
            preload
            fetchPriority="high"
            decoding="sync"
            quality={70}
            className="object-cover"
            sizes="(max-width: 480px) 230px, (max-width: 640px) 270px, (max-width: 1024px) 340px, 420px"
          />
        </div>

        {/* Orbit Skills */}
        <div 
          
          className="absolute inset-0 pointer-events-none"
          style={{ animation: 'spin 30s linear infinite' }}
        >
          {ORBIT_SKILLS.map((skill, index) => {
            const angle = (index * 360) / ORBIT_SKILLS.length;
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius;
            
            return (
              <div
                key={skill.label}
                className="orbit-item absolute pointer-events-auto"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  animation: `orbit-pop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.2 + index * 0.08}s both`,
                }}
              >
                {/* Center alignment wrapper */}
                <div className="-translate-x-1/2 -translate-y-1/2">
                  {/* Counter-rotation wrapper */}
                  <div style={{ animation: 'spin 30s linear infinite reverse' }}>
                    <div
                      className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 xl:w-14 xl:h-14 rounded-full glass shadow-lg hover:scale-110 transition-transform duration-300 relative group cursor-pointer"
                    style={{ 
                      borderColor: `${skill.color}40`,
                      boxShadow: `0 0 20px ${skill.color}20`
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={skill.iconUrl}
                      alt={skill.label}
                      width={28}
                      height={28}
                      decoding="async"
                      className="w-5 h-5 sm:w-6 sm:h-6 xl:w-7 xl:h-7 object-contain"
                    />
                    {/* Tooltip on hover */}
                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1 bg-[var(--bg-card)] border border-[var(--border)] rounded text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                      {skill.label}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
          })}
        </div>
      </div>

      {/* Stats Card */}
      <div
                className="absolute -bottom-2 sm:-bottom-4 -right-1 sm:right-2 md:right-4 xl:right-6 glass-card p-2.5 sm:p-4 flex items-center gap-2.5 sm:gap-3 rounded-2xl shadow-xl border border-white/20 dark:border-white/10 z-20"
      >
        <div className="flex -space-x-2.5 overflow-hidden">
          {CLIENT_INDUSTRIES.map(({ name, icon: Icon, color }) => (
            <div
              key={name}
              title={name}
              className={`relative w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 rounded-full border-2 border-[var(--bg-card)] shrink-0 shadow-sm flex items-center justify-center text-white ${color}`}
            >
              <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
              <span className="sr-only">{name}</span>
            </div>
          ))}
        </div>
        <div>
          <p className="text-[11px] sm:text-xs text-[var(--text-secondary)]">
            <Counter value={100} suffix="+" className="font-bold text-[var(--text)]" /> Happy Clients
          </p>
        </div>
      </div>
    </div>
  );
}
