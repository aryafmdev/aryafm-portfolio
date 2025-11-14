'use client';

import Image from 'next/image';
import Link from 'next/link';

import { socialMediaData } from '@/constants/social-media-data';

const AboutMe = () => {
  return (
    <section className='custom-container py-10 md:py-16'>
      <div className='relative flex flex-col gap-8 md:grid md:grid-cols-2 md:gap-12'>
        {/* Kolom Kiri: Teks Besar */}
        <div className='text-2xl font-semibold text-white md:text-4xl'>
          I turn ideas and designs into functional, accessible, and performant
          websites{' '}
          <span className='text-primary-300'>
            using modern frontend technologies
          </span>
          .
        </div>

        {/* Kolom Kanan: Link + Icon */}
        <div className='flex flex-col items-start justify-between gap-6 md:items-end'>
          {/* Link About Me */}
          <Link
            href='#about'
            className='text-sm font-medium text-white md:absolute md:top-0 md:right-0'
          >
            About Me
          </Link>

          {/* Social Icons */}
          <div className='flex gap-5 md:mt-auto'>
            {socialMediaData.map((item) => (
              <Link
                key={item.alt}
                href={item.href}
                target='_blank'
                aria-label={item.alt}
                className='transition-opacity hover:opacity-80'
              >
                <div className='rounded-full border border-white/20 bg-white/5 p-2'>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    className='h-6 w-6'
                    width={24}
                    height={24}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
