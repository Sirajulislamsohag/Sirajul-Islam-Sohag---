'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import { HeroPortrait } from '@/components/sections/hero-portrait';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Magnetic } from '@/components/animations/magnetic';
import { Typing } from '@/components/animations/typing';
import { AuroraBg } from '@/components/effects/aurora-bg';
import { HeroParticles } from '@/components/effects/hero-particles';
import { TYPING_ROLES, SITE_CONFIG } from '@/lib/constants';
import { cn } from '@/lib/utils';


export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);


  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-20 pb-12 lg:pb-0 h-auto"
    >
      {/* Background */}
      <AuroraBg />
      <HeroParticles />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--bg)]" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-[1fr_1.1fr] xl:grid-cols-2 gap-8 lg:gap-6 xl:gap-16 items-center">
          {/* Left Column (Heading & CTAs) */}
          <div ref={contentRef} className="order-2 lg:order-1 space-y-8">
            <Badge variant="glow" className="hero-animate">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              Available for New Clients
            </Badge>

            <div>
              <p className="hero-animate text-lg text-[var(--text-secondary)] mb-2">Hello, I'm</p>
              <h1
                ref={headingRef}
                className="hero-heading"
              >
                <span className="text-gradient">Sirajul Islam Sohag</span>
                <span className="block mt-3 text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-[var(--text)] tracking-tight">
                  Google Ads Expert
                </span>
              </h1>
              <div className="hero-animate mt-4 text-xl md:text-2xl font-heading text-[var(--text-secondary)] font-semibold">
                <Typing words={TYPING_ROLES} />
              </div>
            </div>

            <p className="hero-animate text-[var(--text-secondary)] text-lg leading-relaxed max-w-lg">
              Google Ads expert and PPC consultant for home service, local service and e-commerce businesses across the USA and beyond. I work hands-on as your Google Ads consultant and PPC expert, turning ad spend into qualified leads and revenue.
            </p>

            <div className="hero-animate flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 pt-1">
              <Link href="#contact" className="w-full sm:w-auto shrink-0">
                <Magnetic className="w-full sm:w-auto block sm:inline-block">
                  <Button 
                    variant="primary" 
                    size="lg" 
                    className="w-full sm:w-auto rounded-full px-5 py-3.5 sm:px-6 sm:py-3.5 xl:px-8 xl:py-4 text-sm sm:text-base xl:text-lg whitespace-nowrap shadow-xl shadow-primary/25 hover:shadow-primary/40" 
                    icon={<ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />}
                  >
                    Book Free Consultation
                  </Button>
                </Magnetic>
              </Link>
              <Link href="#portfolio" className="w-full sm:w-auto shrink-0">
                <Magnetic className="w-full sm:w-auto block sm:inline-block">
                  <Button 
                    variant="glass" 
                    size="lg" 
                    className="w-full sm:w-auto rounded-full px-5 py-3.5 sm:px-6 sm:py-3.5 xl:px-8 xl:py-4 text-sm sm:text-base xl:text-lg whitespace-nowrap" 
                    icon={<Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current shrink-0" />}
                  >
                    View Portfolio
                  </Button>
                </Magnetic>
              </Link>
            </div>
          </div>

          {/* Right Column (Profile Image & Orbit) */}
          <HeroPortrait />
        </div>
      </div>
    </section>
  );
}
