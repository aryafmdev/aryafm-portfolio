'use client';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <section
      className="relative overflow-hidden bg-neutral-950 text-white"
      id="hero"
    >
      {/* 🔹 Background Layer 1: Grid */}
      <div className="absolute inset-0 z-0 bg-[url('/images/bg-grid.png')] bg-cover bg-center opacity-15 pointer-events-none" />

      {/* 🔹 Background Layer 2: Hero Brush */}
      <div className="absolute top-0 left-0 right-0 h-[clamp(20rem,50vw,32rem)] z-0 bg-[url('/images/bg-hero.png')] bg-no-repeat bg-top bg-cover opacity-30 pointer-events-none" />

      {/* 🔹 Main Content */}
      <div className="custom-container relative z-10 py-12 md:py-24">
        <div className="flex flex-col-reverse items-center gap-10 md:grid md:grid-cols-2 md:items-start md:gap-16">
          {/* 🔸 Kiri: Teks + CTA */}
          <div className="text-center md:text-left md:self-center space-y-6">
            <span className="text-sm-regular md:text-md-regular text-neutral-400 block">
              Hi. I am Arya Fajar Maulana.
            </span>
            <h1 className="display-2xl-bold md:text-6xl-bold text-neutral-25">
              FRONT<span className="font-charm font-normal">END</span> DEVELOPER
            </h1>
            <p className="text-sm md:text-md-regular text-neutral-400 mx-auto md:mx-0">
              Passionate about frontend development, I focus on crafting digital products that are visually polished, performance-optimized, and deliver a consistent experience across all platforms.
            </p>
            <Button asChild className="mt-6 w-full md:mt-8 md:w-fit">
              <Link href="#">✉ Hire Me</Link>
            </Button>
          </div>

          {/* 🔸 Kanan: Foto Badge */}
          <div className="relative flex justify-center md:justify-center">
            <Image
              src="/images/hero-image.png"
              alt="Arya Fajar Maulana"
              width={400}
              height={500}
              className="object-contain rounded-xl shadow-lg w-full h-full"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
